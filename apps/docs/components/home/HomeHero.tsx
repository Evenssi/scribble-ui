import Link from 'next/link';
import { Button, Card, Switch, Tag } from 'scribble-ui-react';

import type { Dictionary } from '../../i18n/getDictionary';
import type { Locale } from '../../i18n/config';

import './HomeHero.css';

type Props = {
  locale: Locale;
  /** `dict.home.hero` resolved upstream so this stays a server component. */
  t: Dictionary['home']['hero'];
};

/**
 * Hero — narrative on the left, sticky-note wall on the right.
 *
 * Layout strategy on the right column:
 *   - The wall is a fixed-aspect frame (`.home-hero__right`) sized so
 *     the five sticky-notes have a stable canvas to position against.
 *   - Each note is `position: absolute` against the frame using
 *     `inset` percentages, so they scale with the frame instead of
 *     overlapping when the column is narrow.
 *   - Below 960px the wall collapses to a vertical stack so it stays
 *     legible on tablets / phones.
 *
 * Pure server component — no client JS. The only interactivity is the
 * native `:hover` / `:focus` rules from the underlying components.
 */
export function HomeHero({ locale, t }: Props) {
  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <div className="home-hero__inner">
        <div className="home-hero__left">
          <span className="home-hero__badge">
            <span className="home-hero__badge-dot" aria-hidden="true" />
            {t.badge}
          </span>

          <h1 id="home-hero-title" className="home-hero__title">
            {t.titleLine1}
            <span className="home-hero__title-accent">
              {t.titleAccent}
              <span
                className="home-hero__title-underline"
                aria-hidden="true"
              />
            </span>
            {t.titleLine2}
          </h1>

          <p className="home-hero__tagline">{t.tagline}</p>

          <div className="home-hero__actions">
            <Link
              href={`/${locale}#quick-start`}
              className="home-hero__cta-link"
            >
              <Button variant="primary" size="lg">
                {t.ctaPrimary}
              </Button>
            </Link>
            <Link
              href={`/${locale}/components/button`}
              className="home-hero__cta-link"
            >
              <Button size="lg">{t.ctaSecondary}</Button>
            </Link>
          </div>

          <div className="home-hero__install">
            <code className="home-hero__install-code">{t.installCommand}</code>
            <span className="home-hero__install-hint" aria-hidden="true">
              {t.installCopyHint}
            </span>
          </div>

          <p className="home-hero__meta">{t.meta}</p>
        </div>

        <div className="home-hero__right" aria-hidden="true">
          {/* 1 — Save Draft button, top-left, slight CCW tilt. */}
          <div className="home-hero__sticky home-hero__sticky--draft">
            <Button variant="warning" size="lg">
              {t.stickyDraftLabel}
            </Button>
          </div>

          {/* 2 — Toast (white card with check + body), top-right, slight CW tilt. */}
          <div className="home-hero__sticky home-hero__sticky--toast">
            <div className="home-hero__toast">
              <span className="home-hero__toast-check" aria-hidden="true">
                ✓
              </span>
              <div>
                <div className="home-hero__toast-title">
                  {t.stickyToastTitle}
                </div>
                <div className="home-hero__toast-body">
                  {t.stickyToastBody}
                </div>
              </div>
            </div>
          </div>

          {/* 3 — Weekly report sticky-note Card (yellow note variant + masking
                tape), middle-left. The masking tape is decorative CSS, the
                paper itself is a real <Card variant="note" noteColor="yellow">. */}
          <div className="home-hero__sticky home-hero__sticky--card">
            <span className="home-hero__tape" aria-hidden="true" />
            <Card
              variant="note"
              noteColor="yellow"
              size="md"
              className="home-hero__card"
            >
              <div className="home-hero__card-title">{t.stickyCardTitle}</div>
              <ul className="home-hero__card-list">
                <li>{t.stickyCardBody1}</li>
                <li>{t.stickyCardBody2}</li>
                <li>{t.stickyCardBody3}</li>
              </ul>
            </Card>
          </div>

          {/* 4 — # new · Tooltip tag, middle-right. */}
          <div className="home-hero__sticky home-hero__sticky--tag">
            <Tag color="yellow">
              {t.stickyTagPrefix} <strong>{t.stickyTagName}</strong>
            </Tag>
          </div>

          {/* 5 — Dark switch slab, bottom-right. */}
          <div className="home-hero__sticky home-hero__sticky--switch">
            <Switch defaultChecked />
          </div>
        </div>
      </div>
    </section>
  );
}
