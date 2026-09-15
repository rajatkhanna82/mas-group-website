/**
 * Interim delivery path: a Google Apps Script Web App bound to a Sheet
 * (see DEPLOYMENT.md for the script + setup steps). Isolated the same way
 * as email/resendAdapter.ts so either can be swapped independently.
 */
type SheetsPayload = {
  submittedAt: string;
  productName: string;
  productSlug: string;
  contact: Record<string, string>;
  project: Record<string, string>;
  answers: unknown;
  productMix: unknown;
  sourceUrl: string;
};

export async function logToSheet(webhookUrl: string, secret: string, payload: SheetsPayload): Promise<void> {
  const res = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ secret, ...payload }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(`Sheets webhook responded with ${res.status}: ${detail.slice(0, 300)}`);
  }

  const data = await res.json<{ ok: boolean; error?: string }>().catch(() => ({ ok: false, error: undefined }));
  if (!data.ok) {
    throw new Error(`Sheets webhook reported failure: ${data.error || 'unknown error'}`);
  }
}
