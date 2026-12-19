# Vercel Deployment Manual

**Project:** Raman Patra --- Personal Portfolio  
**Repository:** https://github.com/Raman007-ops/Raman-Portfolio  
**Production Domain:** https://raman-dev007.vercel.app/  
**Generated:** 2026-12-20  
**Status:** Ready for deployment (uncommitted for review)

---

## Import Steps

1. Go to https://vercel.com/new
2. Click **"Import Git Repository"**
3. Select your GitHub account and choose the repository **Raman-Portfolio**
4. **Root Directory:** `client` (the Vite/React app is in the `client/` subfolder)
5. **Framework Preset:** Vite (auto-detected)
6. **Build Command:** `npm run build`
7. **Output Directory:** `dist` (standard Vite output directory)

---

## Environment Variables

| Variable | Source | Required / Optional | Environments | Redeploy Reminder |
|---|---|---|---|---|
| `VITE_WEB3FORMS_ACCESS_KEY` | Vercel Project Settings → Environment Variables | **Required** (production) | Production, Preview | Yes — after changing, trigger a new deployment |
| `VITE_GA_MEASUREMENT_ID` | Vercel Project Settings → Environment Variables | Optional | Production, Preview | Yes — after changing, trigger a new deployment |
| `VITE_SITE_URL` | Vercel Project Settings → Environment Variables | Optional | Production, Preview | Yes — after changing, trigger a new deployment |

**Note:** All env vars are prefixed with `VITE_` so only client-side accessible values are exposed. The `.env.local` and `.env.example` files in the repo document the expected variables.

---

## Post-Deploy Smoke Test List

After the first deployment completes, verify the following:

- [ ] Homepage loads at `https://raman-dev007.vercel.app/`
- [ ] No console errors in browser DevTools (check Console, Network, Security tabs)
- [ ] CSP headers present (check Response headers)
- [ ] Security headers: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, `X-Frame-Options: DENY`
- [ ] Fonts load (Google Fonts: Archivo Black, Manrope) — no CORS errors
- [ ] GSAP animations run in Hero, About, and MaskedHeading sections
- [ ] Accordions in "What I do" and "Recruiters" sections — all rows start closed, click to open/close
- [ ] Contact form: submit with valid data — should fall back to email (patraraman7@gmail.com) if VITE_WEB3FORMS_ACCESS_KEY not configured
- [ ] Horizontal scroll does NOT appear at any viewport width
- [ ] Opening `https://raman-dev007.vercel.app/does-not-exist` returns 404 page with homepage link
- [ ] No network failures for critical assets (favicon, CSS, JS)

---

## Rollback Instructions

1. Go to the Vercel Dashboard → **Deployments**
2. Find the deployment you want to roll back from the list
3. Click the **three dots** (...) → **"Rollback"**
4. Confirm the rollback
5. The site will revert to the previous successful deployment

**Alternatively**, redeploy a prior successful commit/tag by going to **Deployments** → **"..."** → **"Redeploy"**.

---

## Custom Domain Steps

1. In the Vercel Dashboard, go to **Settings → Domains**
2. Add your domain (e.g., `raman.dev` or `www.raman.dev`)
3. Follow Vercel's DNS configuration instructions:
   - Add a **CNAME** record pointing to `cname.vercel-dns.com`
   - Or add an **A/AAAA** record if using an apex domain
4. Vercel will automatically provision HTTPS via Let's Encrypt
5. Wait for DNS propagation (typically a few minutes)
6. Update the **Production Domain** field if needed

---

## Hobby Plan Fair-Use Note

This portfolio is hosted on the **Vercel Hobby plan**, which is free for personal projects. The fair-use limits include:

- ✅ Limited serverless function minutes per month
- ✅ Bandwidth suitable for a personal portfolio (no large file downloads)
- ❌ **Not intended** for public API endpoints, video streaming, or large-scale data processing
- ✅ Contact form via Web3Forms is acceptable (no custom serverless functions needed)
- ❌ Do not use this deployment as a general-purpose backend for other applications

If your usage exceeds the Hobby plan limits, Vercel will contact you to upgrade or adjust your plan.

---

## Quick Reference (Copy-Paste)

```
Root Directory:           client
Framework Preset:         Vite
Build Command:            npm run build
Output Directory:         dist

Env vars (Vercel dashboard):
  VITE_WEB3FORMS_ACCESS_KEY   (required)
  VITE_GA_MEASUREMENT_ID      (optional)
  VITE_SITE_URL               (optional)
```
