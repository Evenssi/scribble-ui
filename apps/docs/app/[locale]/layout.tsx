import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { HandDrawnFilters } from 'scribble-ui-react';

// Pull tokens + component styles from the published package entry.
// `transpilePackages: ['scribble-ui-react']` lets Next.js SWC compile the
// workspace JS source on the fly, while CSS is loaded from dist/.
import 'scribble-ui-react/styles/tokens.css';
import 'scribble-ui-react/styles/components.css';

import './globals.css';

import { DocsTopbar } from '../../components/DocsTopbar';
import { isLocale, locales, type Locale } from '../../i18n/config';
import { getDictionary } from '../../i18n/getDictionary';

type LayoutParams = { locale: string };

/**
 * Pre-render both locales at build time — App Router will still render
 * 404 for any URL that doesn't pass the `notFound()` guard below.
 */
export function generateStaticParams(): LayoutParams[] {
  return locales.map((locale) => ({ locale }));
}

/**
 * Per-locale title / description, driven by the dictionary so en-US and
 * zh-CN never drift apart.
 */
export async function generateMetadata({
  params,
}: {
  params: LayoutParams;
}): Promise<Metadata> {
  if (!isLocale(params.locale)) return {};
  const dict = await getDictionary(params.locale);
  return {
    title: dict.meta.title,
    description: dict.meta.description,
  };
}

/**
 * Locale shell.
 *
 * Owns everything that's identical for the marketing home AND the docs
 * area: <html lang>, the SVG-defs filter mount, the sticky topbar, and
 * locale validation. The sidebar/two-column shell lives one level
 * deeper in `(docs)/layout.tsx` so the home page can render full-bleed
 * without paying the 240px sidebar tax.
 *
 * Route groups `(home)` / `(docs)` do NOT show up in the URL, so all
 * existing links (`/zh-CN`, `/zh-CN/components/button`, ...) keep
 * working unchanged.
 */
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: LayoutParams;
}) {
  if (!isLocale(params.locale)) notFound();
  const locale: Locale = params.locale;
  const dict = await getDictionary(locale);
  const { nav, topbar } = dict;

  return (
    <html lang={locale}>
      <body>
        {/* Mount once so any component can reference #su-hand-c/b/a */}
        <HandDrawnFilters />

        <DocsTopbar locale={locale} brand={nav.brand} t={topbar} />

        {children}
      </body>
    </html>
  );
}
