# Cloudflare deployment

The site deploys to **Cloudflare Pages** using the built-in Git integration. Cloudflare
watches the GitHub repository directly — there is no GitHub Actions workflow and no
API token stored in GitHub.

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

`wrangler.jsonc` declares `pages_build_output_dir: "./dist"`, so Cloudflare uses that
as the output directory even if the dashboard field is left blank.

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
npm run deploy          # vite build && wrangler pages deploy dist
```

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
