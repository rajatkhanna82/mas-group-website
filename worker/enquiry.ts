import { ENQUIRY_PRODUCT_SLUGS, getFormSchema } from '../src/lib/enquiry/schema';
import { validateAnswers, type Answers, type ProductMixRow } from '../src/lib/enquiry/validation';
import { buildEmailContent, buildEnquiryPayload } from '../src/lib/enquiry/payload';
import { sendEmail } from './email/resendAdapter';
import { logToSheet } from './sheets/sheetsAdapter';
import { insertEnquiry, markDelivery, payloadToRow } from './db/enquiriesRepo';
import type { Env } from './index';

type EnquiryRequestBody = {
  productSlug?: string;
  answers?: Answers;
  productMix?: ProductMixRow[];
  honeypot?: string;
  turnstileToken?: string | null;
  sourceUrl?: string;
};

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

async function verifyTurnstile(token: string | null | undefined, secret: string, ip: string | null): Promise<boolean> {
  if (!token) return false;
  const form = new FormData();
  form.append('secret', secret);
  form.append('response', token);
  if (ip) form.append('remoteip', ip);
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form });
  const data = await res.json<{ success: boolean }>();
  return !!data.success;
}

/**
 * No-op placeholder. Real rate limiting needs a Cloudflare KV namespace
 * binding, which this pass deliberately does not provision (see
 * DEPLOYMENT.md pre-launch checklist) — wire it here once that binding
 * exists.
 */
async function checkRateLimit(_env: Env, _ip: string | null): Promise<boolean> {
  return true;
}

export async function handleEnquiry(request: Request, env: Env): Promise<Response> {
  let body: EnquiryRequestBody;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid request.' }, 400);
  }

  const { productSlug, answers = {}, productMix = [], honeypot, turnstileToken, sourceUrl } = body;

  if (!productSlug || !ENQUIRY_PRODUCT_SLUGS.includes(productSlug)) {
    return jsonResponse({ ok: false, error: 'Unknown product.' }, 400);
  }
  const schema = getFormSchema(productSlug)!;

  const ip = request.headers.get('CF-Connecting-IP');
  const rateOk = await checkRateLimit(env, ip);
  if (!rateOk) {
    return jsonResponse({ ok: false, error: 'Too many requests. Please try again later.' }, 429);
  }

  // Silently report success without sending mail so the honeypot doesn't tip off bots.
  if (honeypot) {
    return jsonResponse({ ok: true });
  }

  const errors = validateAnswers(schema, answers);
  if (errors.length > 0) {
    return jsonResponse({ ok: false, error: 'Missing required fields.', fields: errors.map(e => e.field) }, 400);
  }

  if (env.TURNSTILE_SECRET_KEY) {
    const verified = await verifyTurnstile(turnstileToken, env.TURNSTILE_SECRET_KEY, ip);
    if (!verified) {
      return jsonResponse({ ok: false, error: 'Verification failed. Please try again.' }, 400);
    }
  }

  const payload = buildEnquiryPayload(schema, answers, productMix);
  const resolvedSourceUrl = sourceUrl || '';

  // D1 is the durable source of truth — a failure here is a real failure.
  let enquiryId: number;
  try {
    enquiryId = await insertEnquiry(env.DB, payloadToRow(payload, resolvedSourceUrl));
  } catch (err) {
    console.error('Enquiry DB insert failed', err);
    return jsonResponse({ ok: false, error: 'Could not save your enquiry right now. Please try again shortly.' }, 502);
  }

  // Sheets and email are best-effort mirrors: log failures but never fail the
  // request over them, since the enquiry is already safely stored in D1.
  if (env.SHEETS_WEBHOOK_URL) {
    try {
      await logToSheet(env.SHEETS_WEBHOOK_URL, env.SHEETS_WEBHOOK_SECRET || '', {
        submittedAt: payload.submittedAt,
        productName: payload.productName,
        productSlug: payload.productSlug,
        contact: payload.contact,
        project: payload.project,
        answers: payload.answers,
        productMix: payload.productMix,
        sourceUrl: resolvedSourceUrl,
      });
      await markDelivery(env.DB, enquiryId, { sheetLogged: true });
    } catch (err) {
      console.error('Enquiry sheets webhook failed', err);
    }
  }

  if (env.EMAIL_API_KEY && env.ENQUIRY_TO_EMAIL && env.ENQUIRY_FROM_EMAIL) {
    try {
      const email = buildEmailContent(schema, payload, resolvedSourceUrl);
      await sendEmail({
        apiKey: env.EMAIL_API_KEY,
        to: env.ENQUIRY_TO_EMAIL,
        from: env.ENQUIRY_FROM_EMAIL,
        subject: email.subject,
        text: email.text,
        html: email.html,
      });
      await markDelivery(env.DB, enquiryId, { emailSent: true });
    } catch (err) {
      console.error('Enquiry email send failed', err);
    }
  }

  return jsonResponse({ ok: true });
}
