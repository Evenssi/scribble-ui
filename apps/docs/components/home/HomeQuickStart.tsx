import type { Dictionary } from '../../i18n/getDictionary';

import './HomeQuickStart.css';

type Props = {
  /** `dict.home.quickStart` resolved upstream so this is server-only. */
  t: Dictionary['home']['quickStart'];
};

/**
 * Four-step "from zero to first button" introduction. Each step is a
 * sticky-note style card with alternating ±1.5° rotation so the row
 * keeps the hand-drawn rhythm without falling out of grid alignment.
 */
export function HomeQuickStart({ t }: Props) {
  // Stable order — the dictionary keys are nominal but rendering order
  // is enforced here, not in the dictionary, so translators can't shuffle
  // the visual flow by accident.
  const steps = [
    { id: 'install', step: t.steps.install, tilt: -1.5 },
    { id: 'tokens', step: t.steps.tokens, tilt: 1.5 },
    { id: 'filters', step: t.steps.filters, tilt: -1.5 },
    { id: 'draw', step: t.steps.draw, tilt: 1.5 },
  ] as const;

  return (
    <section
      id="quick-start"
      className="home-quick-start"
      aria-labelledby="home-quick-start-title"
    >
      <div className="home-quick-start__inner">
        <div className="home-quick-start__head">
          <span className="home-quick-start__kicker">{t.kicker}</span>
          <h2
            id="home-quick-start-title"
            className="home-quick-start__title"
          >
            {t.title}
          </h2>
          <p className="home-quick-start__subtitle">{t.subtitle}</p>
        </div>

        <ol className="home-quick-start__grid">
          {steps.map(({ id, step, tilt }) => (
            <li
              key={id}
              className="home-quick-start__card"
              style={{ transform: `rotate(${tilt}deg)` }}
            >
              <span
                className="home-quick-start__step-badge"
                aria-hidden="true"
              >
                {step.stepLabel}
              </span>
              <h3 className="home-quick-start__step-title">{step.title}</h3>
              <pre className="home-quick-start__code">
                <code>{step.code}</code>
              </pre>
              <p className="home-quick-start__step-desc">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
