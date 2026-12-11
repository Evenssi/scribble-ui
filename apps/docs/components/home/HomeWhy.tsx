import type { Dictionary } from '../../i18n/getDictionary';

import './HomeWhy.css';

type Props = {
  /** `dict.home.why` resolved upstream — server-only. */
  t: Dictionary['home']['why'];
};

/**
 * "Why scribble-ui" — three big feature cards with sticky-tape decals.
 * The icons are inline SVG so we don't pull a new icon dependency just
 * for the home page.
 */
export function HomeWhy({ t }: Props) {
  const cards = [
    {
      id: 'craft' as const,
      tilt: -1,
      icon: <PencilIcon />,
      iconBg: 'var(--su-note-yellow)',
    },
    {
      id: 'zeroRuntime' as const,
      tilt: 0.5,
      icon: <BoltIcon />,
      iconBg: 'var(--su-note-orange)',
    },
    {
      id: 'production' as const,
      tilt: -0.5,
      icon: <GearIcon />,
      iconBg: 'var(--su-note-mint)',
    },
  ];

  return (
    <section className="home-why" aria-labelledby="home-why-title">
      <div className="home-why__inner">
        <div className="home-why__head">
          <span className="home-why__kicker">{t.kicker}</span>
          <h2 id="home-why-title" className="home-why__title">
            {t.title}
          </h2>
          <p className="home-why__subtitle">{t.subtitle}</p>
        </div>

        <div className="home-why__grid">
          {cards.map(({ id, tilt, icon, iconBg }) => (
            <article
              key={id}
              className="home-why__card"
              style={{ transform: `rotate(${tilt}deg)` }}
            >
              <span className="home-why__tape" aria-hidden="true" />
              <span
                className="home-why__icon"
                style={{ background: iconBg }}
                aria-hidden="true"
              >
                {icon}
              </span>
              <h3 className="home-why__card-title">{t.cards[id].title}</h3>
              <p className="home-why__card-body">{t.cards[id].body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---- Inline icons ---------------------------------------------- */
function PencilIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"
      />
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        fill="currentColor"
        d="M11 21h-1l1-7H7.5c-.58 0-.57-.32-.38-.66.19-.34.05-.08.07-.12C8.48 10.94 10.42 7.54 13 3h1l-1 7h3.5c.49 0 .56.33.47.51l-.07.15C12.96 17.55 11 21 11 21z"
      />
    </svg>
  );
}

function GearIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"
      />
    </svg>
  );
}
