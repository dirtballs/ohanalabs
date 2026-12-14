import type { AppData } from './apps/app-data';
import { STEADY_PREMIUM } from './prices';

/* Limited-time sales. One entry per app, keyed by slug. While a sale runs,
   the notice shows and the full-price dollar amounts for that app are hidden
   (the App Store shows the real sale price). When endsAt passes, the notice
   goes away and app-data's prices come back on their own. Delete an entry to
   end a sale early. Nothing in app-data is removed. */

export type Sale = {
  /** Sentence shown in the notice. */
  text: string;
  /** App Store page the notice links to. */
  href: string;
  /** First instant the sale is over. */
  endsAt: string;
  /** Replacement copy used only while the sale runs, so no full price shows. */
  during: {
    unlockPrice?: string;
    priceLabel?: string;
    /** Support FAQ answers to swap, matched by question. */
    faqAnswers?: Record<string, string>;
  };
};

/** End of Jan 1, 2027 in Pacific time. */
const SALE_ENDS_AT = '2027-01-02T00:00:00-08:00';

export const sales: Record<string, Sale> = {
  skylight: {
    text: 'Skylight Ultra is half price through Jan 1.',
    href: 'https://apps.apple.com/us/app/id6769922192',
    endsAt: SALE_ENDS_AT,
    during: {
      unlockPrice: 'Ultra, one-time unlock',
      priceLabel: 'One-time unlock for Skylight Ultra',
      faqAnswers: {
        'Is Skylight a subscription?': 'No. Skylight Ultra is a one-time unlock, not a subscription.',
      },
    },
  },
  steady: {
    text: 'Steady Lifetime is half price through Jan 1.',
    href: 'https://apps.apple.com/us/app/id6761083351',
    endsAt: SALE_ENDS_AT,
    during: {
      unlockPrice: `Premium ${STEADY_PREMIUM}`,
    },
  },
};

export function getSale(slug: string): Sale | undefined {
  return sales[slug];
}

export function isSaleActive(slug: string, now: Date = new Date()): boolean {
  const sale = sales[slug];
  return !!sale && now.getTime() < new Date(sale.endsAt).getTime();
}

/** The app with sale-time copy swapped in while its sale is running. */
export function withSale(app: AppData, now: Date = new Date()): AppData {
  const sale = sales[app.slug];
  if (!sale || !isSaleActive(app.slug, now)) return app;
  const { unlockPrice, priceLabel, faqAnswers } = sale.during;
  return {
    ...app,
    unlockPrice: unlockPrice ?? app.unlockPrice,
    priceLabel: priceLabel ?? app.priceLabel,
    supportFaqs: app.supportFaqs.map((f) =>
      faqAnswers?.[f.question] ? { ...f, answer: faqAnswers[f.question] } : f,
    ),
  };
}
