import { notFound } from 'next/navigation';

import { isLocale, type Locale } from '../../../i18n/config';
import { getDictionary } from '../../../i18n/getDictionary';

import { HomeFooter } from '../../../components/home/HomeFooter';
import { HomeHero } from '../../../components/home/HomeHero';
import { HomeQuickStart } from '../../../components/home/HomeQuickStart';
import { HomeShowcase } from '../../../components/home/HomeShowcase.client';
import { HomeWhy } from '../../../components/home/HomeWhy';

import './page.css';

/**
 * Home page (per-locale, marketing).
 *
 * Lives inside the `(home)` route group so it escapes the docs
 * `(docs)/layout.tsx` sidebar shell — that means the page can span the
 * full viewport (matches the 1440-wide Ardot design 1:1).
 *
 * Composed of five static "scenes" (Hero · Quick Start · Why ·
 * Showcase · Footer). Each scene receives only the slice of the
 * dictionary it needs, so:
 *   - this file stays a pure server component (no `'use client'`),
 *   - the only client island is `HomeShowcase.client.tsx` which owns
 *     the filter chip state.
 *
 * The 35-component browse experience lives in the sidebar of the
 * `(docs)` group — visitors who want the dense list go through any
 * `/components/*` route to access it.
 */
export default async function HomePage({
  params,
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) notFound();
  const locale: Locale = params.locale;
  const dict = await getDictionary(locale);
  const { home } = dict;

  return (
    <article className="home">
      <HomeHero locale={locale} t={home.hero} />
      <HomeQuickStart t={home.quickStart} />
      <HomeWhy t={home.why} />
      <HomeShowcase locale={locale} t={home.showcase} />
      <HomeFooter locale={locale} t={home.footer} />
    </article>
  );
}
