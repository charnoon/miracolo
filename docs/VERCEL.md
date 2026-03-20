# Deploy MIRACOLO to Vercel

## One-time: Git + Vercel dashboard

1. Commit and push this repo to GitHub (or GitLab / Bitbucket).
2. In [Vercel](https://vercel.com) → **Add New Project** → import the repo.
3. **Framework preset:** Next.js (auto-detected).
4. **Environment variables** (optional but recommended):
   - `NEXT_PUBLIC_SITE_URL` — your production URL, e.g. `https://miracolo.vercel.app` (helps Open Graph / metadata).
   - `NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN` — e.g. `your-store.myshopify.com`
   - `NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN` — Storefront API token  
   If Shopify vars are omitted, the site runs with **mock product data** (fine for a design/client preview).

5. Deploy. Share the **Preview** or **Production** URL with the client.

## CLI (optional)

```bash
npx vercel login
npx vercel        # preview
npx vercel --prod # production
```

Set the same env vars in the project on Vercel or via `vercel env pull`.

## Large assets

`public/` includes large PNGs. If the repo is slow to clone, consider [Git LFS](https://git-lfs.github.com/) or moving hero assets to a CDN later.
