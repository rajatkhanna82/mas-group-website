/**
 * Isolated email-provider adapter. Resend today; swap the implementation
 * here (not in enquiry.ts) if MAS moves to a different provider later.
 */
type SendEmailParams = {
  apiKey: string;
  to: string;
  from: string;
  subject: string;
  text: string;
  html: string;
};

export async function sendEmail(params: SendEmailParams): Promise<void> {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${params.apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: params.from,
      to: [params.to],
      subject: params.subject,
      text: params.text,
      html: params.html,
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(`Email provider responded with ${res.status}: ${detail.slice(0, 300)}`);
  }
}
