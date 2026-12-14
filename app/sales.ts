/* Limited-time sales. One entry per app, keyed by slug. Remove an entry (or
   let endsAt pass) and the notice disappears from the app page and the home
   card. SaleNotice also checks the clock in the browser, so a cached page
   hides it at the end time too. No dollar amounts here: the App Store shows
   the real prices. */

export type Sale = {
  /** Sentence shown in the notice. */
  text: string;
  /** App Store page the notice links to. */
  href: string;
  /** First instant the sale is over. */
  endsAt: string;
};

/** End of Jan 1, 2027 in Pacific time. */
const SALE_ENDS_AT = '2027-01-02T00:00:00-08:00';

export const sales: Record<string, Sale> = {
  skylight: {
    text: 'Skylight Ultra is half price through Jan 1.',
    href: 'https://apps.apple.com/us/app/id6769922192',
    endsAt: SALE_ENDS_AT,
  },
  steady: {
    text: 'Steady Lifetime is half price through Jan 1.',
    href: 'https://apps.apple.com/us/app/id6761083351',
    endsAt: SALE_ENDS_AT,
  },
};

export function getSale(slug: string): Sale | undefined {
  return sales[slug];
}
