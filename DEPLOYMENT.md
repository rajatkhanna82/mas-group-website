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
forms from `/products/:slug/enquire` and emails the submission to
`rajat.khanna@masgroup.in` via Resend. It validates the product slug and required
fields server-side, checks a hidden honeypot field, and returns a generic
success/error response — provider errors are never forwarded to the client.

### Required Cloudflare secrets

Set these under the Worker's **Settings → Variables and Secrets** (as *secrets*, not
plain variables) before enquiries can actually be emailed:

| Secret               | Purpose                                              |
| --------------------- | ----------------------------------------------------- |
| `EMAIL_API_KEY`       | Resend API key                                        |
| `ENQUIRY_TO_EMAIL`    | `rajat.khanna@masgroup.in`                             |
| `ENQUIRY_FROM_EMAIL`  | A sender address on a domain verified with Resend      |
| `TURNSTILE_SECRET_KEY`| Optional — enables server-side Turnstile verification  |

```bash
npx wrangler secret put EMAIL_API_KEY
npx wrangler secret put ENQUIRY_TO_EMAIL
npx wrangler secret put ENQUIRY_FROM_EMAIL
npx wrangler secret put TURNSTILE_SECRET_KEY   # optional
```

Until `EMAIL_API_KEY` / `ENQUIRY_TO_EMAIL` / `ENQUIRY_FROM_EMAIL` are all set, the
endpoint responds with a generic "temporarily unavailable" error instead of sending
mail — the form UI still works end-to-end, it just can't deliver until these are
configured.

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
- [ ] Set `EMAIL_API_KEY` / `ENQUIRY_TO_EMAIL` / `ENQUIRY_FROM_EMAIL` Worker secrets and
      send a real test enquiry from each of the 9 product enquiry forms
- [ ] Verify the Resend sender domain (`ENQUIRY_FROM_EMAIL`) is a domain verified with
      Resend, not just any address
- [ ] Decide whether to enable Cloudflare Turnstile before launch (see "Product
      enquiry API" above) and provision a KV namespace for rate limiting if needed
