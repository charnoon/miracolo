# Launch MIRACOLO

Follow these steps once; total time ~10 minutes if the repo is already on GitHub.

## 1. Ship the code

```bash
git status
git add -A
git commit -m "chore: ready for production"
git push origin main
```

Use your real branch/remote if different.

## 2. Create the Vercel project

1. Go to [vercel.com/new](https://vercel.com/new) and sign in (GitHub is easiest).
2. **Import** the `miracolo` repository.
3. **Framework:** Next.js (auto-detected). Root directory: `.` Build: `next build`, Output: default.
4. Click **Deploy** (first deploy works without env vars).

## 3. Environment variables (Vercel → Project → Settings → Environment Variables)

| Variable | When | Example |
|----------|------|---------|
| `NEXT_PUBLIC_SITE_URL` | **Recommended** after first deploy | `https://miracolo.vercel.app` or your custom domain |
| `NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN` | When using real Shopify | `your-store.myshopify.com` |
| `NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN` | When using real Shopify | Storefront API token |

- Without Shopify vars, the site uses **mock catalogue data** (fine for client review).
- After adding or changing vars, **Redeploy** (Deployments → ⋮ → Redeploy).

Copy from `.env.local.example` locally; never commit `.env.local`.

## 4. Custom domain (optional)

Vercel → Project → **Domains** → add `www.yourdomain.com` and follow DNS instructions.

Update `NEXT_PUBLIC_SITE_URL` to match the primary domain.

## 5. Images today (`public/`)

All current imagery lives under **`public/`** (hero, packshot, `product-gallery/`, logos). **No code change required** for launch—Vercel serves these as static files.

**If the repo is huge or clones are slow:**

### Option A — Git LFS (same folders, smaller git objects)

```bash
brew install git-lfs   # or see https://git-lfs.github.com
git lfs install
git lfs track "public/**/*.png"
git add .gitattributes
git add public/**/*.png
git commit -m "chore: track PNGs with Git LFS"
git push origin main
```

> **Note:** Files already committed as normal blobs stay that way until you [migrate](https://github.com/git-lfs/git-lfs/wiki/Tutorial#migrating-existing-repository-data-to-lfs) with `git lfs migrate` (optional, for history cleanup).

### Option B — Later: CDN or Shopify

- Upload assets to **Vercel Blob**, **Cloudinary**, or **Shopify Files** and switch URLs in code when you’re ready.
- Product photos can eventually come from the **Shopify** API; keep `public/` for brand-only art.

## 6. Client handoff checklist

- [ ] Production URL works over HTTPS.
- [ ] Age gate: click **Enter** once; confirm site loads.
- [ ] `NEXT_PUBLIC_SITE_URL` set and redeployed (social previews / metadata).
- [ ] Shopify vars added when the store is ready, then retest shop + PDP.

## CLI deploy (alternative)

```bash
npx vercel login
npx vercel --prod
```

Set env vars in the Vercel dashboard for that project.

See also: [VERCEL.md](./VERCEL.md) (short reference).
