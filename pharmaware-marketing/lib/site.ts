/** Public address of the site, used for canonical, sitemap and social card URLs. */
export const siteUrl =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const siteTitle = "Pharmaware · Pharmacy system for the till, dispensary and stock";

/** The hero paragraph, also used as the page description. */
export const siteDescription =
  "Sell, dispense, order stock and close the day in one Windows app. Built for busy Zimbabwean pharmacies: US dollars and ZWG side by side, fiscalised receipts, and a till that keeps selling when the internet drops.";
