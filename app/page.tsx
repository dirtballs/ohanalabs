import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from '@phosphor-icons/react/ssr';
import { appList, comingSoonApps, forClient, previewApps, releasedApps, type AppData } from './apps/app-data';
import { SiteNav } from './site-chrome';
import { WaveMark } from './wave-mark';
import { AppStack } from './app-stack';
import { HeroFocus, type HeroApp } from './hero-focus';
import { Reveal, RevealGroup, RevealItem } from './reveal';
import { withSale } from './sales';
import { getLatestReleases, recentFromLatest } from './store-facts';

/* The Latest update lines and the New this week strip read the App Store
   lookup, cached, so the page re-renders hourly (which also drops sale copy after its end date). */
export const revalidate = 3600;

const CUSTOM_APP_MAIL = 'mailto:support@ohanalabs.app?subject=Custom%20iOS%20macOS%20app';

const values: Array<[string, string]> = [
  ['Calm on purpose', 'An app should lower the volume of your day, not raise it.'],
  ['Your details stay yours', 'Health and home data stays on your device wherever we can manage it.'],
  ['Small things, done right', 'The screens you open every morning get the most attention.'],
  ['Made for the real week', 'Designed around the week you actually have, not an ideal one.'],
];

const numberWords = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];

/** Spell small counts so copy stays in sync with app-data rather than
 *  hardcoding a number that goes stale each time an app ships. */
function spell(n: number) {
  return numberWords[n] ?? String(n);
}
const title = (s: string) => s.replace(/^\w/, (c) => c.toUpperCase());

function toHeroApp(app: AppData): HeroApp {
  return {
    slug: app.slug,
    name: app.name,
    iconSrc: app.iconSrc,
    iconAlt: app.iconAlt,
    releaseStage: app.releaseStage,
    screenshotPaths: app.screenshotPaths,
    screenshotAlts: app.screenshotAlts,
    previewImageSrc: app.previewImageSrc,
    previewImageAlt: app.previewImageAlt,
    appStoreUrl: app.appStoreUrl,
    primaryLink: app.primaryLink,
    detailHref: app.detailHref,
  };
}

export default async function Home() {
  const steady = appList.find((a) => a.slug === 'steady')!;
  const jade = appList.find((a) => a.slug === 'jade-run')!;
  /* Launch-week stack: Steady → Jade → rest (Jade at #2). */
  const stackApps = [
    steady,
    jade,
    ...appList.filter((a) => a.slug !== 'steady' && a.slug !== 'jade-run'),
  ].map((a) => forClient(withSale(a)));
  const latest = await getLatestReleases(appList);

  return (
    <>
      <SiteNav />

      <main id="main">
        {/* 1. HERO. Icon strip focuses an app; Steady is the default. */}
        <section className="relative flex min-h-[100dvh] items-center overflow-hidden px-5 pb-12 pt-16 sm:px-8">
          <div className="caustics" aria-hidden="true" />
          <div
            className="absolute left-1/2 top-1/2 -z-10 h-[42rem] w-[72rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(47_126_216/0.22),transparent_66%)] blur-3xl"
            aria-hidden="true"
          />

          <HeroFocus apps={stackApps.map(toHeroApp)} defaultSlug="steady">
            <p className="inline-flex items-center rounded-full border border-tide-400/40 bg-tide-400/10 px-3 py-1 text-[0.625rem] font-semibold uppercase tracking-label text-tide-200">
              Three apps on the App Store
            </p>

            <h1 className="mt-7 text-[clamp(3.5rem,11vw,9rem)] font-semibold leading-[0.88] tracking-display">
              Built with
              <br />
              <span className="text-tide-400">aloha.</span>
            </h1>

            <p className="mt-8 max-w-[38ch] text-lg leading-8 text-sand-500 sm:text-xl">
              {title(spell(appList.length))} apps for your health, your weather, your books,
              what is for dinner, and a tile-matching run.
            </p>
          </HeroFocus>
        </section>

        {/* 1b. JADE LAUNCH STRIP — flashier: compete + charms + runs. */}
        <section
          aria-label="Jade Run launch"
          className="relative overflow-hidden border-y border-tide-400/25 bg-gradient-to-br from-tide-600/40 via-abyss-900 to-abyss-950"
        >
          <div className="caustics opacity-70" aria-hidden="true" />
          <div
            className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-tide-400/25 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:py-24">
            <div>
              <p className="text-[0.625rem] font-semibold uppercase tracking-label text-tide-200">
                Jade Run · live on the App Store
              </p>
              <h2 className="mt-4 max-w-[18ch] text-4xl font-semibold tracking-display sm:text-6xl">
                Same board. Better bragging rights.
              </h2>
              <p className="mt-5 max-w-[46ch] text-lg leading-8 text-sand-100 sm:text-xl sm:leading-9">
                Match tiles, keep a five-second chain, and draft charms that bend the run — then
                beat today&apos;s shared daily or send a JR2 code and duel a friend on the exact same
                board.
              </p>

              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {[
                  ['Daily board', 'One shared UTC board. One attempt. Compare clean.'],
                  ['Friend challenges', 'JR2 codes lock the same seed, shape, and target.'],
                  ['Charm shelf', 'Tempo, score, suits, finish bonuses — pick your bend.'],
                  ['Quick or Classic', 'Three-board sprint or an eight-board climb.'],
                ].map(([title, body]) => (
                  <li
                    key={title}
                    className="rounded-container border border-white/10 bg-abyss-950/50 px-4 py-3.5"
                  >
                    <p className="text-sm font-semibold text-tide-200">{title}</p>
                    <p className="mt-1 text-sm leading-6 text-sand-300">{body}</p>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href="/jaderun"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-tide-400 px-6 py-3.5 text-sm font-semibold text-abyss-950 shadow-glow transition duration-200 hover:bg-tide-200 active:scale-[0.98]"
                >
                  How to play
                  <ArrowRight size={16} weight="bold" />
                </Link>
                {jade.appStoreUrl ? (
                  <a
                    href={jade.appStoreUrl}
                    className="inline-flex items-center justify-center rounded-full border border-tide-400/40 bg-tide-400/10 px-6 py-3.5 text-sm font-semibold text-sand-100 transition duration-200 hover:border-tide-200 hover:bg-tide-400/20 active:scale-[0.98]"
                  >
                    Download on the App Store
                  </a>
                ) : null}
              </div>
            </div>

            <div className="relative mx-auto flex w-full max-w-sm items-end justify-center gap-3 lg:max-w-none">
              <div className="w-[46%] -rotate-6">
                <Image
                  src={jade.screenshotPaths[0]}
                  alt={jade.screenshotAlts?.[0] ?? 'Jade Run board'}
                  width={1206}
                  height={2622}
                  sizes="(min-width: 1024px) 14vw, 40vw"
                  className="h-auto w-full rounded-inner shadow-glow ring-1 ring-tide-400/40"
                />
              </div>
              <div className="w-[52%] translate-y-2 rotate-3">
                <Image
                  src={jade.screenshotPaths[3] ?? jade.screenshotPaths[1]}
                  alt={jade.screenshotAlts?.[3] ?? jade.screenshotAlts?.[1] ?? 'Jade Run daily result'}
                  width={1206}
                  height={2622}
                  sizes="(min-width: 1024px) 16vw, 45vw"
                  className="h-auto w-full rounded-inner shadow-glow ring-1 ring-white/15"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. THE STACK. Every app pins and settles over the last one.
              GSAP island, isolated from the Motion reveals elsewhere. */}
        <section id="apps" className="relative">
          <div className="mx-auto max-w-6xl px-5 pb-4 pt-24 sm:px-8">
            <Reveal>
              <h2 className="max-w-[18ch] text-4xl font-semibold leading-[1.02] tracking-display sm:text-6xl">
                {title(spell(appList.length))} apps for the parts of the day that repeat.
              </h2>
              <p className="mt-7 max-w-[52ch] text-lg leading-8 text-sand-500">
                {[
                  `${title(spell(releasedApps.length))} on the App Store`,
                  `${spell(previewApps.length)} in TestFlight`,
                  comingSoonApps.length
                    ? `${spell(comingSoonApps.length)} coming soon`
                    : null,
                ]
                  .filter(Boolean)
                  .join(', ')}
                . Ohana means family, and that sets the bar.
              </p>
            </Reveal>
          </div>

          {(() => {
            const fresh = recentFromLatest(latest);
            if (fresh.length === 0) return null;
            return (
              <div className="mx-auto mt-10 flex max-w-6xl flex-wrap items-center justify-center gap-2 px-5 sm:px-8">
                <span className="text-sm text-sand-400">New this week:</span>
                {fresh.map((rel) => {
                  const app = appList.find((a) => a.slug === rel.slug)!;
                  return (
                  <Link
                    key={app.slug}
                    href={app.detailHref ?? `/apps/${app.slug}`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-1.5 text-sm text-sand-400 transition-colors hover:border-white/20 hover:text-sand-100"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-tide-400" aria-hidden="true" />
                    {app.name.split(':')[0]} {rel.version}
                    {rel.headline ? `: ${rel.headline}` : null}
                    <span aria-hidden="true">→</span>
                  </Link>
                  );
                })}
              </div>
            );
          })()}

          <AppStack apps={stackApps} latest={latest} />
        </section>

        {/* 3. WHY OHANA. Full-bleed ambient field, type at poster scale. */}
        <section id="ohana" className="relative overflow-hidden border-t border-white/5">
          <div className="caustics" aria-hidden="true" />
          <div className="relative mx-auto max-w-6xl px-5 py-28 sm:px-8 lg:py-40">
            <Reveal>
              <WaveMark className="w-16 text-tide-400" />
              <h2 className="mt-10 max-w-[14ch] text-[clamp(2.75rem,7vw,6rem)] font-semibold leading-[0.98] tracking-display">
                Family is the standard.
              </h2>
              <p className="mt-10 max-w-[54ch] text-lg leading-8 text-sand-300 sm:text-xl sm:leading-9">
                Ohana means nobody gets left behind. For an app that is not a slogan, it is a list:
                open it fast, work when the signal drops, and keep what is personal on the device.
              </p>
            </Reveal>

            <RevealGroup className="mt-20 grid gap-px overflow-hidden rounded-container bg-white/5 sm:grid-cols-2 lg:grid-cols-4">
              {values.map(([name, copy]) => (
                <RevealItem key={name} className="bg-abyss-900/80 p-8">
                  <h3 className="text-base font-semibold tracking-heading text-sand-100">{name}</h3>
                  <p className="mt-3 text-sm leading-7 text-sand-500">{copy}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>

        {/* 4. CONTACT. The quietest thing on the page, on purpose. */}
        <section className="border-t border-white/5">
          <div className="mx-auto max-w-6xl px-5 py-28 text-center sm:px-8 lg:py-36">
            <Reveal>
              <p className="text-[0.625rem] font-semibold uppercase tracking-label text-tide-400">
                Say aloha
              </p>
              <h2 className="mx-auto mt-7 max-w-[16ch] text-[clamp(2.25rem,5.5vw,4.5rem)] font-semibold leading-[1.02] tracking-display">
                There is always room at the table.
              </h2>
              <p className="mx-auto mt-7 max-w-[48ch] leading-8 text-sand-500">
                Support, a TestFlight ask, or a custom iOS / macOS build. Same inbox — say which in
                the subject.
              </p>
              <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href="mailto:support@ohanalabs.app"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-tide-400 px-6 py-3.5 text-sm font-semibold text-abyss-950 transition duration-200 hover:bg-tide-200 active:scale-[0.98]"
                >
                  Get in touch
                  <ArrowRight size={16} weight="bold" />
                </a>
                <a
                  href={CUSTOM_APP_MAIL}
                  className="inline-flex items-center justify-center rounded-full border border-abyss-600 px-6 py-3.5 text-sm font-semibold text-sand-300 transition duration-200 hover:border-tide-600 hover:text-sand-100 active:scale-[0.98]"
                >
                  Want an app built?
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 text-sm text-sand-600 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="flex items-center gap-2.5">
            <WaveMark className="w-5 text-abyss-600" />
            <span>
              <span className="tabular">{new Date().getFullYear()}</span> Ohana Labs LLC. Built with
              aloha.
            </span>
          </p>
          <div className="flex flex-wrap gap-6">
            <Link className="transition hover:text-sand-100" href="/about">
              About &amp; contact
            </Link>
            <a className="transition hover:text-sand-100" href="mailto:support@ohanalabs.app">
              Contact
            </a>
            <Link className="transition hover:text-sand-100" href="/privacy">
              Privacy
            </Link>
            <Link className="transition hover:text-sand-100" href="/terms">
              Terms
            </Link>
          </div>
        </div>
        <div className="mx-auto max-w-6xl px-5 pb-8 sm:px-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <a href="https://fazier.com" target="_blank"><img src="https://fazier.com/api/v1//public/badges/launch_badges.svg?badge_type=launched&theme=dark" width={120} alt="Fazier badge" /></a>
        </div>
      </footer>
    </>
  );
}
