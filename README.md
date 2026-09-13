# MAS Group Website

Corporate website for MAS Group / MAS RollPro steel processing line equipment.

## Stack

- React 19 + TypeScript + Vite
- React Router
- Cloudflare Pages (Git integration)

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run typecheck
npm run build
```

The build output lands in `dist/`.

## Deployment

Cloudflare Pages is connected to this repository's `main` branch. A push to `main`
publishes production; any other branch gets a preview URL. Full setup and custom-domain
steps are in [DEPLOYMENT.md](./DEPLOYMENT.md).

Manual deploy:

```bash
npx wrangler login
npm run deploy
```

## Project layout

```
index.html              Vite entry
src/App.tsx             Routes and page components
src/data.ts             Product, client and company content
src/styles.css          Global styles
public/images/          Product photos, renders and client logos
public/_redirects       SPA fallback for React Router
public/sitemap.xml      Canonical URLs (www.masrollpro.com)
wrangler.jsonc          Cloudflare Pages build output config
```

## Content

Website content and product specifications are based on the supplied MAS Group
brochure. Verify current leadership names, addresses, contact numbers and technical
specifications before public launch.
