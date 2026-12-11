import { notFound } from 'next/navigation';

import { DocsNavLink } from '../../../components/DocsNavLink';
import { isLocale, type Locale } from '../../../i18n/config';
import { getDictionary } from '../../../i18n/getDictionary';
import { COMPONENT_GROUPS } from '../../../i18n/groups';

type LayoutParams = { locale: string };

/**
 * Docs shell — sidebar + main column.
 *
 * Anything inside the `(docs)` route group inherits this two-column
 * layout (240px sidebar + flexible main with `.docs-main` padding).
 * The home page lives in the sibling `(home)` group, so it does NOT
 * inherit the sidebar — that frees the marketing layout to span the
 * full viewport.
 *
 * The route group itself is invisible to the URL: `/components/button`
 * resolves to `(docs)/components/button/page.tsx` without any prefix.
 */
export default async function DocsGroupLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: LayoutParams;
}) {
  if (!isLocale(params.locale)) notFound();
  const locale: Locale = params.locale;
  const dict = await getDictionary(locale);
  const { nav } = dict;

  // Structural grouping (which slug belongs to which group, in what
  // order) lives in i18n/groups.ts so the sidebar and home page can't
  // drift apart. Translatable text (group titles, item names) still
  // comes from the dict.
  const groups = COMPONENT_GROUPS.map(({ key, items }) => ({
    title: nav.groups[key],
    items,
  }));

  return (
    <div className="docs-shell">
      <aside className="docs-sidebar">
        <nav className="docs-nav">
          <p className="docs-nav-section">{nav.gettingStarted}</p>
          <DocsNavLink href={`/${locale}`}>{nav.introduction}</DocsNavLink>

          {groups.map((group) => (
            <details key={group.title} className="docs-nav-group" open>
              <summary className="docs-nav-section docs-nav-summary">
                {group.title}
              </summary>
              {group.items.map((slug) => (
                <DocsNavLink
                  key={slug}
                  href={`/${locale}/components/${slug}`}
                >
                  {dict.home.items[slug as keyof typeof dict.home.items].name}
                </DocsNavLink>
              ))}
            </details>
          ))}
        </nav>
      </aside>
      <main className="docs-main">{children}</main>
    </div>
  );
}
