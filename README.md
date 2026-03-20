# MIRACOLO

Luxury cigar brand site — Next.js (App Router), Tailwind, optional Shopify Storefront.

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Copy `.env.local.example` to `.env.local` when you connect Shopify.

## Launch (Vercel)

**→ [docs/LAUNCH.md](./docs/LAUNCH.md)** — push to GitHub, import on Vercel, env vars, images, domain.

## Stack

- Next.js 16, React 19, TypeScript
- Tailwind CSS v4
- Optional: `@shopify/storefront-api-client` (falls back to mock products if unset)

## Legal / UX

- **Age gate** on first visit (24h `localStorage`). Client must click **Enter** to view the site.
