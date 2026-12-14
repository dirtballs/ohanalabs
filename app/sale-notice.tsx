'use client';

import { useSyncExternalStore } from 'react';
import { getSale } from './sales';

/* Shows the sale for an app until its end time. Pages here are static or
   cached, so the check runs on the server when a page is built and again in
   the browser, which hides the notice at the end time even for a page that
   was cached earlier. */

const subscribe = (notify: () => void) => {
  const id = setInterval(notify, 60_000);
  return () => clearInterval(id);
};

function useSaleOver(endsAt: string) {
  const end = new Date(endsAt).getTime();
  const isOver = () => Date.now() >= end;
  return useSyncExternalStore(subscribe, isOver, isOver);
}

type Props = {
  slug: string;
  /** banner: app page, above the hero buttons. line: home card. */
  variant: 'banner' | 'line';
};

export function SaleNotice({ slug, variant }: Props) {
  const sale = getSale(slug);
  const over = useSaleOver(sale?.endsAt ?? '1970-01-01T00:00:00Z');
  if (!sale || over) return null;

  if (variant === 'line') {
    return (
      <p className="mt-3 text-sm font-medium text-tide-200" data-sale={slug}>
        {sale.text}{' '}
        <a
          href={sale.href}
          className="underline decoration-tide-400/60 underline-offset-4 transition hover:text-sand-100"
        >
          See it on the App Store
        </a>
      </p>
    );
  }

  return (
    <div
      data-sale={slug}
      className="mt-8 flex max-w-xl flex-col gap-3 rounded-container border border-tide-400/40 bg-tide-400/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <p className="text-base font-medium text-sand-100">{sale.text}</p>
      <a
        href={sale.href}
        className="inline-flex shrink-0 items-center justify-center rounded-full bg-tide-400 px-5 py-2.5 text-sm font-semibold text-abyss-950 transition duration-200 hover:bg-tide-200 active:scale-[0.98]"
      >
        View on the App Store
      </a>
    </div>
  );
}
