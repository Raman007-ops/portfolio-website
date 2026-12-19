// Prebuild checks for Vercel deployment readiness.
// Runs before `npm run build`.
// Fails the build when VERCEL_ENV=production and VITE_WEB3FORMS_ACCESS_KEY is missing.
// Warns when optional VITE_GA_MEASUREMENT_ID is missing.

const vercelEnv = process.env.VERCEL_ENV;
const accessKey = process.env.VITE_WEB3FORMS_ACCESS_KEY;
const gaId = process.env.VITE_GA_MEASUREMENT_ID;

let failures = 0;

function fail(msg) {
  console.error(`[prebuild] FATAL: ${msg}`);
  failures += 1;
}

function warn(msg) {
  console.warn(`[prebuild] WARNING: ${msg}`);
}

// In production, the Web3Forms access key is required for the contact form.
if (vercelEnv === 'production') {
  if (!accessKey || accessKey === 'your_web3forms_access_key_here') {
    fail(
      'VITE_WEB3FORMS_ACCESS_KEY is missing or a placeholder in production. '
      + 'Set it in Vercel project settings → Environment Variables before building.',
    );
  } else {
    console.log('[prebuild] VITE_WEB3FORMS_ACCESS_KEY is set (production).');
  }
} else if (!accessKey || accessKey === 'your_web3forms_access_key_here') {
  console.log('[prebuild] VITE_WEB3FORMS_ACCESS_KEY not set locally — contact form will fall back to the direct email link.');
}

// GA ID is optional but recommended for production.
if (!gaId || gaId === 'G-XXXXXXXXXX') {
  warn('VITE_GA_MEASUREMENT_ID is missing — Google Analytics will not be enabled.');
} else {
  console.log('[prebuild] VITE_GA_MEASUREMENT_ID is set.');
}

if (failures > 0) {
  process.exit(1);
}

console.log('[prebuild] All prebuild checks passed.');
