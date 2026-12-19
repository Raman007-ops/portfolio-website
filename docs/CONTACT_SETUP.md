# Contact Form Setup

The contact form uses the Web3Forms API to send messages directly to your inbox — no backend required.

## Getting started

1. Sign up at [web3forms.com](https://web3forms.com) — they'll email you an access key.
2. Copy `.env.example` to `.env.local` in the client root:
   ```bash
   cp .env.example .env.local
   ```
3. Paste your access key into `.env.local` as `VITE_WEB3FORMS_ACCESS_KEY`.
4. Run `npm install` to install dependencies.
5. Start the dev server: `npm run dev`.

## Environment variables on hosting platforms

Vite bakes `VITE_` variables in at build time. On Vercel, Netlify, or any other hosting platform, set `VITE_WEB3FORMS_ACCESS_KEY` in the environment variables and redeploy.

## Files changed

- `src/lib/sendContact.js` — POSTs form data to Web3Forms API
- `src/sections/contact/contact.jsx` — form submit handler with validation, loading state, success/error states, 30s cooldown
- `src/sections/contact/contact.jsx` — Web3Forms honeypot (`botcheck`) checkbox added
- `.env.example` — example environment variable
- `.env.local` — your local key (do not commit)
- `.gitignore` — excludes `.env*` and `.env.local`
- `package.json` — removed `nodemailer` dependency (no longer needed)