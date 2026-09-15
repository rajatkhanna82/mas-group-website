import { ENQUIRY_PRODUCT_SLUGS, getFormSchema } from '../src/lib/enquiry/schema';
import { validateAnswers, type Answers, type ProductMixRow } from '../src/lib/enquiry/validation';
import { buildEmailContent, buildEnquiryPayload } from '../src/lib/enquiry/payload';
import { sendEmail } from './email/resendAdapter';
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
  const email = buildEmailContent(schema, payload, sourceUrl || '');

  if (!env.EMAIL_API_KEY || !env.ENQUIRY_TO_EMAIL || !env.ENQUIRY_FROM_EMAIL) {
    console.error('Enquiry email not sent: EMAIL_API_KEY / ENQUIRY_TO_EMAIL / ENQUIRY_FROM_EMAIL not configured.');
    return jsonResponse({ ok: false, error: 'Enquiry submission is temporarily unavailable. Please email us directly.' }, 500);
  }

  try {
    await sendEmail({
      apiKey: env.EMAIL_API_KEY,
      to: env.ENQUIRY_TO_EMAIL,
      from: env.ENQUIRY_FROM_EMAIL,
      subject: email.subject,
      text: email.text,
      html: email.html,
    });
  } catch (err) {
    console.error('Enquiry email send failed', err);
    return jsonResponse({ ok: false, error: 'Could not send your enquiry right now. Please try again shortly.' }, 502);
  }

  return jsonResponse({ ok: true });
}
