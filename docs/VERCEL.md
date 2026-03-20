# Vercel — quick reference

Full step-by-step: **[LAUNCH.md](./LAUNCH.md)**.

- Import repo → **Deploy** → add **`NEXT_PUBLIC_SITE_URL`** after you know the URL.
- Optional Shopify: `NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN`, `NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN` (see `.env.local.example`).
- **Images:** served from `public/`; optional **Git LFS** for large PNGs — see LAUNCH.md §5.

```bash
npx vercel login && npx vercel --prod
```
