// Everything you may want to change lives here.

// The full-size kit page. Can also be set in Vercel as the environment
// variable VITE_REDIRECT_URL.
const PRODUCT_URL =
  import.meta.env.VITE_REDIRECT_URL ||
  'https://xtovia.com/products/full-hair-revival-system';

// Copies the tracking tags from this page's address (utm_source, utm_medium,
// utm_campaign, etc.) onto the product page link, so Shopify can credit
// the sale to the right campaign.
function withTracking(url) {
  if (typeof window === 'undefined') return url;
  const dest = new URL(url);
  const here = new URLSearchParams(window.location.search);
  for (const [key, value] of here) {
    const isTag = key.startsWith('utm_') || key === 'gclid' || key === 'fbclid';
    if (isTag && !dest.searchParams.has(key)) dest.searchParams.set(key, value);
  }
  return dest.toString();
}

// Where the customer goes: on button tap, and automatically after the countdown.
export const REDIRECT_URL = withTracking(PRODUCT_URL);

// Seconds before the automatic redirect. Set to 0 to turn the auto-redirect off.
export const REDIRECT_SECONDS = 10;

export const CASHBACK_AMOUNT = 494;

// Terms line under the steps. Fill these in before going live.
export const VALIDITY_DATE = '[VALIDITY DATE]';
export const TERMS_URL = 'https://xtovia.com/[TERMS LINK]';