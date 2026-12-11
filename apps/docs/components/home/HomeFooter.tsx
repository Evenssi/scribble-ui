import Link from 'next/link';

import type { Dictionary } from '../../i18n/getDictionary';
import type { Locale } from '../../i18n/config';

import './HomeFooter.css';

type Props = {
  locale: Locale;
  /** `dict.home.footer` resolved upstream — server-only. */
  t: Dictionary['home']['footer'];
};

/**
 * Dark-navy footer that closes the page. Three link columns plus a
 * brand/license block on the left, ending with copyright + a small
 * "Hand-drawn ❤" signature.
 */
export function HomeFooter({ locale, t }: Props) {
  // External links open in a new tab; internal links use Link so
  // Next.js can prefetch them.
  const isExternal = (href: string) =>
    href.startsWith('http') || href.startsWith('mailto:');

  type Group = {
    title: string;
    items: { label: string; href: string }[];
  };

  const groups: Group[] = [
    {
      title: t.docs.title,
      items: [
        { label: t.docs.quickStart, href: `/${locale}#quick-start` },
        { label: t.docs.components, href: `/${locale}` },
        { label: t.docs.theming, href: `/${locale}` },
        { label: t.docs.changelog, href: `/${locale}` },
      ],
    },
    {
      title: t.community.title,
      items: [
        { label: t.community.github, href: 'https://github.com' },
        { label: t.community.issues, href: 'https://github.com' },
        { label: t.community.discussions, href: 'https://github.com' },
        { label: t.community.contribute, href: `/${locale}` },
      ],
    },
    {
      title: t.more.title,
      items: [
        { label: t.more.releases, href: 'https://github.com' },
        { label: t.more.designKit, href: `/${locale}` },
        { label: t.more.friends, href: `/${locale}` },
      ],
    },
  ];

  return (
    <footer className="home-footer" aria-labelledby="home-footer-brand">
      <div className="home-footer__inner">
        <div className="home-footer__top">
          <div className="home-footer__brand">
          <span className="home-footer__brand-badge" aria-hidden="true">
            S
          </span>
          <h2 id="home-footer-brand" className="home-footer__brand-name">
            scribble-ui
          </h2>
          <p className="home-footer__brand-tagline">{t.brandTagline}</p>
          <p className="home-footer__brand-license">{t.license}</p>
        </div>

        <nav
          className="home-footer__columns"
          aria-label={t.docs.title}
        >
          {groups.map((group) => (
            <div key={group.title} className="home-footer__column">
              <h3 className="home-footer__column-title">{group.title}</h3>
              <ul className="home-footer__column-list">
                {group.items.map((item) =>
                  isExternal(item.href) ? (
                    <li key={item.label}>
                      <a
                        className="home-footer__link"
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {item.label}
                      </a>
                    </li>
                  ) : (
                    <li key={item.label}>
                      <Link className="home-footer__link" href={item.href}>
                        {item.label}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </div>
          ))}
        </nav>
        </div>

        <div className="home-footer__divider" aria-hidden="true" />

        <div className="home-footer__bottom">
          <p className="home-footer__copy">{t.copyright}</p>
          <p className="home-footer__made-with">{t.madeWith}</p>
        </div>
      </div>
    </footer>
  );
}
