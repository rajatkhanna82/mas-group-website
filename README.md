# MAS Group Website

Corporate website for MAS Group / MAS RollPro steel processing line equipment.

## Stack

- React 19 + TypeScript + Vite
- React Router
- Cloudflare Workers (static assets + a small `/api/enquiry` API), deployed via
  Cloudflare Pages' Git integration

## Local development

```bash
npm install
npm run dev
```

To test the production Worker (static assets + `/api/enquiry`) locally:

```bash
npm run build
npx wrangler dev
```

## Production build

```bash
npm run typecheck
npm run build
npm run test
```

The build output lands in `dist/`.

## Deployment

Cloudflare Pages is connected to this repository's `main` branch. A push to `main`
publishes production; any other branch gets a preview URL. Full setup, required
secrets, and custom-domain steps are in [DEPLOYMENT.md](./DEPLOYMENT.md).

Manual deploy:

```bash
npx wrangler login
npm run deploy
```

## Project layout

```
index.html                   Vite entry
src/App.tsx                  Routes and page components
src/data.ts                  Product, client and company content
src/data/enquiryForms.json   Product enquiry form field definitions (9 products)
src/lib/enquiry/             Shared schema/validation/payload logic (used by both
                              the React form and the Worker)
src/components/enquiry/      Schema-driven enquiry form renderer
src/pages/EnquiryPage.tsx    /products/:slug/enquire route
src/styles.css               Global styles
worker/                      Cloudflare Worker: serves static assets and
                              POST /api/enquiry
public/images/                Product photos, renders and client logos
public/sitemap.xml           Canonical URLs (www.masrollpro.com)
wrangler.jsonc                Cloudflare Worker + static assets config
```

## Product enquiry forms

Nine of the eleven products have a schema-driven, multi-step enquiry form at
`/products/:slug/enquire` (RTO and Specialized Equipment keep the generic Contact
CTA). Submissions POST to `/api/enquiry`, which emails MAS's engineering team — see
[DEPLOYMENT.md](./DEPLOYMENT.md) for the Cloudflare secrets this requires.

## Content

Website content and product specifications are based on the supplied MAS Group
brochure. Verify current leadership names, addresses, contact numbers and technical
specifications before public launch.
