# Cloudflare deployment

The site deploys to **Cloudflare Pages** using the built-in Git integration. Cloudflare
watches the GitHub repository directly — there is no GitHub Actions workflow and no
API token stored in GitHub.

Cloudflare's current build pipeline runs the unified `wrangler deploy` command rather
than `wrangler pages deploy`, so this project is set up as a **Worker with a static
assets fallback** (`worker/index.ts`, configured via `main` + `assets` in
`wrangler.jsonc`) rather than a classic Pages-Functions project. The Worker serves the
built site for every request except `POST /api/enquiry`, which it handles itself (see
"Product enquiry API" below).

## One-time setup

1. Push this repository to GitHub (`main` branch).
2. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** →
   **Connect to Git**.
3. Authorise Cloudflare's GitHub app and select the `mas-group-website` repository.
4. Build settings:

   | Setting                | Value           |
   | ---------------------- | --------------- |
   | Framework preset       | Vite            |
   | Build command          | `npm run build` |
   | Build output directory | `dist`          |
   | Root directory         | `/`             |
   | Node version           | 22              |

   Set the Node version with an environment variable `NODE_VERSION = 22` under
   **Settings → Environment variables** (production and preview).

5. **Save and Deploy.** The first build takes a few minutes; the site then lands on
   `https://mas-group-website.pages.dev`.

`wrangler.jsonc` declares `assets.directory: "./dist"`, so Cloudflare uses that as the
output directory even if the dashboard field is left blank.

## Automatic deployments

- Every push to `main` triggers a **production** deployment.
- Every push to any other branch, and every pull request, gets its own **preview**
  deployment at a unique `*.mas-group-website.pages.dev` URL.

## SPA routing

`wrangler.jsonc` sets `assets.not_found_handling: "single-page-application"`, so any
request that doesn't match a built file falls back to `index.html`. This is required
because React Router handles routes such as `/products/cold-rolling-mills` in the
browser. Without it, a direct hit or a refresh on any non-root URL returns a 404.

(A `public/_redirects` catch-all like `/* /index.html 200` achieves the same thing on
classic Cloudflare Pages, but Cloudflare's current build pipeline deploys via
`wrangler deploy`, which flags that exact rule as an infinite-loop risk and rejects
the deploy — hence `not_found_handling` instead.)

## Manual deployment

Useful for testing without a push:

```bash
npx wrangler login
npm run deploy          # vite build && wrangler deploy
```

Test the Worker (static assets + `/api/enquiry`) locally before deploying:

```bash
npm run build
npx wrangler dev
```

## Product enquiry API

`POST /api/enquiry` (implemented in `worker/enquiry.ts`) receives the product enquiry
forms from `/products/:slug/enquire`. It validates the product slug and required
fields server-side, checks a hidden honeypot field, and returns a generic
success/error response — provider errors are never forwarded to the client.

Every valid submission is delivered to up to three places:

1. **Cloudflare D1** (`worker/db/`) — the durable source of truth. A submission is
   only reported as failed to the user if this write fails. This is where the future
   internal CRM (planned to live on this same domain) will eventually read from.
2. **Google Sheets** (via a Apps Script webhook, `worker/sheets/sheetsAdapter.ts`) —
   best-effort mirror for a human-readable view today, while the CRM doesn't exist
   yet. A failure here is logged but never fails the request.
3. **Email** (via Resend, `worker/email/resendAdapter.ts`) — also best-effort. It
   silently starts working the moment `ENQUIRY_FROM_EMAIL`'s domain is verified with
   Resend, with no further code changes needed.

The `enquiries` D1 table has `email_sent` / `sheet_logged` flags per row so you can
see which delivery paths actually succeeded for any given enquiry.

### Cloudflare D1 (already set up)

A D1 database named `mas-group-enquiries` is created and bound as `DB` in
`wrangler.jsonc`. To inspect it:

```bash
npx wrangler d1 execute mas-group-enquiries --remote --command "SELECT * FROM enquiries ORDER BY id DESC LIMIT 20"
```

The schema lives in `worker/db/schema.sql`. If it ever needs to change, edit that file
and re-run (`CREATE TABLE IF NOT EXISTS` makes it safe to re-apply):

```bash
npx wrangler d1 execute mas-group-enquiries --remote --file=worker/db/schema.sql
```

### Google Sheets webhook (interim, until the CRM exists)

1. Create a Google Sheet with this header row (matches the columns the script writes):
   `Timestamp | Product | Product Slug | Company | Contact Person | Email | Office Phone | Mobile Phone | Country | Address | Installation Location | Required Month | Required Year | Nearest Sea Port | Technical Answers (JSON) | Product Mix (JSON) | Source URL`
2. In that Sheet: **Extensions → Apps Script**, replace the default code with:

   ```js
   const SHARED_SECRET = 'PASTE_THE_SHEETS_WEBHOOK_SECRET_HERE';

   function doPost(e) {
     try {
       const data = JSON.parse(e.postData.contents);
       if (data.secret !== SHARED_SECRET) {
         return ContentService.createTextOutput(JSON.stringify({ ok: false, error: 'unauthorized' }))
           .setMimeType(ContentService.MimeType.JSON);
       }
       const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
       sheet.appendRow([
         new Date(data.submittedAt || new Date().toISOString()),
         data.productName || '',
         data.productSlug || '',
         (data.contact && data.contact.companyName) || '',
         (data.contact && data.contact.contactPersonName) || '',
         (data.contact && data.contact.email) || '',
         (data.contact && data.contact.officePhone) || '',
         (data.contact && data.contact.mobilePhone) || '',
         (data.contact && data.contact.country) || '',
         (data.contact && data.contact.address) || '',
         (data.project && data.project.installationLocation) || '',
         (data.project && data.project.requiredMonth) || '',
         (data.project && data.project.requiredYear) || '',
         (data.project && data.project.nearestSeaPort) || '',
         JSON.stringify(data.answers || {}),
         JSON.stringify(data.productMix || []),
         data.sourceUrl || ''
       ]);
       return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
     } catch (err) {
       return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
         .setMimeType(ContentService.MimeType.JSON);
     }
   }
   ```

3. **Deploy → New deployment → Web app**. Execute as "Me", access "Anyone". Copy the
   deployment URL (`https://script.google.com/macros/s/.../exec`).
4. Set it as a Worker secret:
   ```bash
   npx wrangler secret put SHEETS_WEBHOOK_URL
   ```
   `SHEETS_WEBHOOK_SECRET` (the value that must match `SHARED_SECRET` in the script
   above) is already set.

### Required Cloudflare secrets for email (Resend)

Already configured on this Worker (`EMAIL_API_KEY`, `ENQUIRY_TO_EMAIL`,
`ENQUIRY_FROM_EMAIL`, `SHEETS_WEBHOOK_SECRET`) — listed here for reference and for
redeploying to a different Cloudflare account:

| Secret                  | Purpose                                             |
| ------------------------ | ---------------------------------------------------- |
| `EMAIL_API_KEY`          | Resend API key                                       |
| `ENQUIRY_TO_EMAIL`       | Recipient address                                    |
| `ENQUIRY_FROM_EMAIL`     | A sender address on a domain verified with Resend    |
| `SHEETS_WEBHOOK_URL`     | The Apps Script Web App URL (see above)              |
| `SHEETS_WEBHOOK_SECRET`  | Shared secret checked by the Apps Script             |
| `TURNSTILE_SECRET_KEY`   | Optional — enables server-side Turnstile verification|

```bash
npx wrangler secret put EMAIL_API_KEY
npx wrangler secret put ENQUIRY_TO_EMAIL
npx wrangler secret put ENQUIRY_FROM_EMAIL
npx wrangler secret put SHEETS_WEBHOOK_URL
npx wrangler secret put TURNSTILE_SECRET_KEY   # optional
```

**Current status:** `ENQUIRY_FROM_EMAIL` is temporarily set to an address on
`masgroup.in`, which is not yet verified with Resend (nobody on this project has DNS
admin access to it yet). Email delivery will silently start working once that
domain — or a different `ENQUIRY_FROM_EMAIL` domain — is verified in Resend; no code
or secret changes needed beyond re-running `wrangler secret put ENQUIRY_FROM_EMAIL` if
the address itself changes. Until then, D1 and the Sheets webhook are the working
delivery paths.

### Optional: Cloudflare Turnstile (bot protection)

The form is Turnstile-ready but inert until configured — no CAPTCHA shows and no
token is required unless both of these are set:

- `VITE_TURNSTILE_SITE_KEY` — a **build-time** variable (not a secret) read by the
  React app via `import.meta.env`. Set it under the Pages/Workers project's
  **Environment variables** (build-time), then trigger a redeploy so the build picks
  it up.
- `TURNSTILE_SECRET_KEY` — the matching secret, used server-side to verify the token.

### Not yet provisioned: rate limiting

`worker/enquiry.ts` has a `checkRateLimit()` stub that currently always allows the
request. Real rate limiting needs a Cloudflare KV namespace binding, which this pass
deliberately did not create — add one and wire it into that function before public
launch if abuse becomes a concern.

## Custom domain

After the first successful deployment and a check of the `*.pages.dev` URL:

1. Pages project → **Custom domains** → **Set up a custom domain**.
2. Add `www.masrollpro.com` as the canonical hostname.
3. Add the apex `masrollpro.com` and redirect it to `www` with a Cloudflare
   Bulk Redirect or a Redirect Rule.

`public/sitemap.xml` and `public/robots.txt` already reference
`https://www.masrollpro.com` — update both if the canonical hostname changes.

## Pre-launch checklist

- [ ] Verify leadership names, addresses and contact numbers in `src/data.ts`
- [ ] Verify technical specifications against the current MAS brochure
- [ ] Confirm every route renders on the `*.pages.dev` URL, including deep links
- [ ] Attach the custom domain and confirm HTTPS
- [ ] Submit the sitemap in Google Search Console
- [ ] Send a real test enquiry from each of the 9 product enquiry forms and confirm
      each row lands in `SELECT * FROM enquiries` on D1
- [ ] Set up the Google Sheets Apps Script webhook (see "Product enquiry API" above)
      so submissions are human-visible until the CRM exists
- [ ] Once `masgroup.in` DNS access is available, verify it (or another domain) with
      Resend and re-check `ENQUIRY_FROM_EMAIL`
- [ ] Decide whether to enable Cloudflare Turnstile before launch (see "Product
      enquiry API" above) and provision a KV namespace for rate limiting if needed
