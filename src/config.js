// Everything you may want to change lives here.

// Where the customer goes: on button tap, and automatically after the countdown.
// Can also be set in Vercel as the environment variable VITE_REDIRECT_URL.
export const REDIRECT_URL =
  import.meta.env.VITE_REDIRECT_URL ||
  'https://xtovia.com/products/full-hair-revival-system';

// Seconds before the automatic redirect. Set to 0 to turn the auto-redirect off.
export const REDIRECT_SECONDS = 10;

export const CASHBACK_AMOUNT = 494;

// Terms line under the steps. Fill these in before going live.
export const VALIDITY_DATE = '[VALIDITY DATE]';
export const TERMS_URL = 'https://xtovia.com/[TERMS LINK]';
