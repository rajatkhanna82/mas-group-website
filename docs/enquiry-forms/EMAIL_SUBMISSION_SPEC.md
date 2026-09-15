# Enquiry submission / email delivery specification

## Destination
All website product-enquiry submissions should be delivered to:

**rajat.khanna@masgroup.in**

## Required architecture
The browser must POST form data to a server-side endpoint such as `POST /api/enquiry`.

Do not:
- put SMTP credentials or API keys in React/Vite client code;
- rely on `mailto:` as the primary production submission path;
- send raw unchecked HTML from the browser into an email.

## Recommended implementation for the existing Cloudflare deployment
Implement the endpoint in the Cloudflare Worker that serves the site (or in a separate Worker bound to the same domain).

Use an email API provider from the Worker, with secrets stored as Cloudflare Worker secrets:
- `EMAIL_API_KEY`
- `ENQUIRY_TO_EMAIL=rajat.khanna@masgroup.in`
- `ENQUIRY_FROM_EMAIL=enquiries@masgroup.in` after the domain/sender is verified with the email provider.

A provider such as Resend can be used, but keep the mail adapter isolated so the provider can be changed later.

## Request payload
```json
{
  "formVersion": "1.0",
  "productSlug": "slitting-lines",
  "productName": "Slitting Lines",
  "submittedAt": "ISO-8601 timestamp",
  "contact": {},
  "project": {},
  "answers": {},
  "productMix": []
}
```

## Email format
Subject:
`Website Enquiry — {Product Name} — {Company Name}`

Body:
1. Product / page
2. Contact details
3. Project details
4. Technical requirements grouped exactly as on the form
5. Product mix table
6. Special requirements/comments
7. Submission timestamp and source page URL

Also attach or include a machine-readable JSON block so the enquiry can later feed CRM/ERP systems.

## Validation and abuse controls
- Validate on both client and server.
- Require company/contact/email.
- Validate product slug against the schema; do not accept arbitrary form names.
- Add a hidden honeypot field.
- Add Cloudflare Turnstile before public launch.
- Apply rate limiting.
- Escape all submitted values before building HTML email.
- Do not log full contact/enquiry payloads unnecessarily.
- Return a generic error response; never expose provider keys or raw provider errors.

## UX
After successful submission:
- Show a clear success state.
- Preserve a copy of the submitted answers in memory long enough to allow “Print / Save as PDF”.
- Optionally send an acknowledgement email to the enquirer later, but the first production requirement is the internal email to rajat.khanna@masgroup.in.
