'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Avatar,
  Breadcrumb,
  BreadcrumbItem,
  Button,
  Card,
  Input,
  Select,
  Switch,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Tag,
} from 'scribble-ui-react';

import type { Dictionary } from '../../i18n/getDictionary';
import type { Locale } from '../../i18n/config';

import './HomeShowcase.css';

type Props = {
  locale: Locale;
  /** `dict.home.showcase` resolved upstream. */
  t: Dictionary['home']['showcase'];
};

/**
 * Component-category filter chips. The chip key matches the showcase
 * card's `category` so the visible 12 cards filter on click.
 *
 * Keep `all` first — it's the default selected state.
 */
type FilterKey = 'all' | 'dataEntry' | 'feedback' | 'navigation' | 'overlay' | 'layout';

/**
 * One preview card slot.
 *
 * `demo` strategy:
 *   - Components that render in-place (Button, Input, Switch, Select,
 *     Card, Tabs, Breadcrumb, Avatar, Tag) use the **real** component
 *     so visitors see the exact look-and-feel.
 *   - Components with portal/global side effects (Tooltip, Toast,
 *     Modal, Drawer) use a **static visual mock** that faithfully
 *     copies the real CSS — same hard offset shadow, asymmetric
 *     corners, dashed borders, sticky-note tints — but renders into
 *     the preview frame instead of escaping to <body>.
 */
type Preview = {
  id: string;
  category: Exclude<FilterKey, 'all'>;
  tilt: number;
  title: string;
  description: string;
  demo: React.ReactNode;
};

/**
 * The 12 hand-picked previews. Order matches the design spec
 * (Button → Input → Toast → Modal in row 1, etc.) and is kept here
 * rather than in the dictionary so translators cannot reorder it.
 */
function buildPreviews(t: Dictionary['home']['showcase']): Preview[] {
  const p = t.previews;
  return [
    {
      id: 'button',
      category: 'dataEntry',
      tilt: -1.5,
      title: p.button.title,
      description: p.button.description,
      // Real component, sized to fit comfortably in the preview frame.
      demo: (
        <div className="home-showcase__demo-stack">
          <Button variant="warning" size="sm">
            {p.button.demoLabel}
          </Button>
        </div>
      ),
    },
    {
      id: 'input',
      category: 'dataEntry',
      tilt: 1,
      title: p.input.title,
      description: p.input.description,
      // The Input is naturally `width: 100%`. Wrap it so it stays
      // inside the dashed preview frame instead of bleeding past.
      demo: (
        <div className="home-showcase__demo-stack home-showcase__demo--block">
          <Input placeholder={p.input.demoPlaceholder} />
        </div>
      ),
    },
    {
      id: 'toast',
      category: 'feedback',
      // Static mock — Toast lives in a global Toaster portal and would
      // not render inside a 96px-tall preview frame correctly. The
      // markup below mirrors the real `.su-toast--success` look.
      tilt: -1,
      title: p.toast.title,
      description: p.toast.description,
      demo: <ToastMock message={p.toast.demoMessage} />,
    },
    {
      id: 'modal',
      category: 'overlay',
      // Static mock — Modal renders to <body> with a dimmed overlay.
      // We instead show a miniature window that hints at its shape.
      tilt: 1.5,
      title: p.modal.title,
      description: p.modal.description,
      demo: (
        <ModalMock title={p.modal.demoTitle} body={p.modal.demoBody} />
      ),
    },
    {
      id: 'tabs',
      category: 'navigation',
      tilt: 1,
      title: p.tabs.title,
      description: p.tabs.description,
      // Real Tabs — TabPanels are required even when empty so we pass
      // `{null}` placeholders to satisfy the prop contract.
      demo: (
        <div className="home-showcase__demo-stack home-showcase__demo--block">
          <Tabs defaultValue="t1" size="sm">
            <TabList>
              <Tab value="t1">{p.tabs.tab1}</Tab>
              <Tab value="t2">{p.tabs.tab2}</Tab>
            </TabList>
            <TabPanels>
              <TabPanel value="t1">{null}</TabPanel>
              <TabPanel value="t2">{null}</TabPanel>
            </TabPanels>
          </Tabs>
        </div>
      ),
    },
    {
      id: 'tooltip',
      category: 'overlay',
      // Static mock — real Tooltip portals into <body>, which would
      // either escape the frame or never appear at all in SSG. The
      // mock keeps the speech-bubble + tail visual.
      tilt: -1,
      title: p.tooltip.title,
      description: p.tooltip.description,
      demo: <TooltipMock content={p.tooltip.demoLabel} />,
    },
    {
      id: 'switch',
      category: 'dataEntry',
      tilt: 1.5,
      title: p.switch.title,
      description: p.switch.description,
      demo: (
        <div className="home-showcase__demo-stack home-showcase__demo--switch">
          <Switch defaultChecked />
        </div>
      ),
    },
    {
      id: 'card',
      category: 'layout',
      tilt: -1.5,
      title: p.card.title,
      description: p.card.description,
      // Use the actual Card with `variant="note"` so visitors see a
      // proper sticky-note paper inside the preview, sized to fit.
      demo: (
        <div className="home-showcase__demo-stack home-showcase__demo--block">
          <Card
            variant="note"
            noteColor="yellow"
            size="sm"
            className="home-showcase__demo-card"
          >
            <strong>{p.card.demoTitle}</strong>
            <span>{p.card.demoBody}</span>
          </Card>
        </div>
      ),
    },
    {
      id: 'select',
      category: 'dataEntry',
      tilt: -1,
      title: p.select.title,
      description: p.select.description,
      demo: (
        <div className="home-showcase__demo-stack home-showcase__demo--block">
          <Select
            placeholder={p.select.demoPlaceholder}
            options={[
              { value: 'yellow', label: 'Yellow' },
              { value: 'mint', label: 'Mint' },
              { value: 'pink', label: 'Pink' },
            ]}
          />
        </div>
      ),
    },
    {
      id: 'drawer',
      category: 'overlay',
      // Static mock — Drawer renders a portal with overlay; we show a
      // miniature side-sheet thumbnail instead.
      tilt: 1,
      title: p.drawer.title,
      description: p.drawer.description,
      demo: <DrawerMock label={p.drawer.demoLabel} />,
    },
    {
      id: 'breadcrumb',
      category: 'navigation',
      tilt: -1,
      title: p.breadcrumb.title,
      description: p.breadcrumb.description,
      demo: (
        <div className="home-showcase__demo-stack home-showcase__demo--bc">
          <Breadcrumb>
            <BreadcrumbItem>{p.breadcrumb.demoHome}</BreadcrumbItem>
            <BreadcrumbItem>{p.breadcrumb.demoComponents}</BreadcrumbItem>
            <BreadcrumbItem>{p.breadcrumb.demoCurrent}</BreadcrumbItem>
          </Breadcrumb>
        </div>
      ),
    },
    {
      id: 'avatar',
      category: 'layout',
      tilt: 1.5,
      title: p.avatar.title,
      description: p.avatar.description,
      demo: (
        <div className="home-showcase__demo-stack home-showcase__demo--avatar">
          <Avatar initials="J" />
          <Avatar initials="A" />
          <Avatar initials="X" />
        </div>
      ),
    },
  ];
}

/* =====================================================================
   Static visual mocks for components with portal/global side effects.
   These render inside the preview frame instead of escaping to <body>.
   They imitate the look-and-feel of the real components — same hard
   offset shadow, asymmetric corners, dashed borders, sticky-note
   tints — without paying the runtime portal cost.
   ===================================================================== */

function ToastMock({ message }: { message: string }) {
  return (
    <div className="home-showcase__mock-toast" role="status" aria-live="polite">
      <span className="home-showcase__mock-toast-icon" aria-hidden="true">
        ✓
      </span>
      <span className="home-showcase__mock-toast-body">{message}</span>
      <span className="home-showcase__mock-toast-close" aria-hidden="true">
        ✕
      </span>
    </div>
  );
}

function TooltipMock({ content }: { content: string }) {
  return (
    <div className="home-showcase__mock-tooltip-wrap">
      {/* Trigger sits below; tooltip bubble sits above with a tail. */}
      <div className="home-showcase__mock-tooltip-bubble">
        {content}
        <span
          className="home-showcase__mock-tooltip-tail"
          aria-hidden="true"
        />
      </div>
      <span className="home-showcase__mock-tooltip-trigger">?</span>
    </div>
  );
}

function ModalMock({ title, body }: { title: string; body: string }) {
  return (
    <div className="home-showcase__mock-modal" aria-hidden="true">
      {/* Close button at top-right (real Modal places ✕ in same spot). */}
      <span className="home-showcase__mock-modal-close" aria-hidden="true">
        ✕
      </span>
      <strong className="home-showcase__mock-modal-title">{title}</strong>
      <span className="home-showcase__mock-modal-body">{body}</span>
    </div>
  );
}

function DrawerMock({ label }: { label: string }) {
  return (
    <div className="home-showcase__mock-drawer" aria-hidden="true">
      {/* Faux dimmed page underneath. */}
      <span className="home-showcase__mock-drawer-page" />
      {/* Right-anchored paper panel — flush right edge, dashed header. */}
      <div className="home-showcase__mock-drawer-panel">
        <span className="home-showcase__mock-drawer-label">{label}</span>
        <span className="home-showcase__mock-drawer-row" />
        <span className="home-showcase__mock-drawer-row" />
      </div>
    </div>
  );
}

const FILTER_ORDER: FilterKey[] = [
  'all',
  'dataEntry',
  'feedback',
  'navigation',
  'overlay',
  'layout',
];

export function HomeShowcase({ locale, t }: Props) {
  const [filter, setFilter] = React.useState<FilterKey>('all');
  const previews = React.useMemo(() => buildPreviews(t), [t]);

  const visible =
    filter === 'all'
      ? previews
      : previews.filter((p) => p.category === filter);

  return (
    <section
      className="home-showcase"
      aria-labelledby="home-showcase-title"
    >
      <div className="home-showcase__inner">
        <div className="home-showcase__head">
          <span className="home-showcase__kicker">{t.kicker}</span>
          <h2 id="home-showcase-title" className="home-showcase__title">
            {t.title}
          </h2>
          <p className="home-showcase__subtitle">{t.subtitle}</p>
        </div>

        <div
          className="home-showcase__filters"
          role="tablist"
          aria-label={t.title}
        >
          {FILTER_ORDER.map((key) => {
            const active = filter === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                className={
                  active
                    ? 'home-showcase__chip home-showcase__chip--active'
                    : 'home-showcase__chip'
                }
                onClick={() => setFilter(key)}
              >
                {t.filters[key]}
              </button>
            );
          })}
        </div>

        <ul className="home-showcase__grid">
          {visible.map((preview) => (
            <li
              key={preview.id}
              className="home-showcase__card"
              style={{ transform: `rotate(${preview.tilt}deg)` }}
            >
              <div className="home-showcase__preview" aria-hidden="true">
                {preview.demo}
              </div>
              <h3 className="home-showcase__card-title">{preview.title}</h3>
              <p className="home-showcase__card-desc">{preview.description}</p>
            </li>
          ))}
        </ul>

        <div className="home-showcase__view-all-wrap">
          <Link
            href={`/${locale}/components/button`}
            className="home-showcase__view-all"
          >
            <Tag color="yellow" size="lg">
              {t.viewAll}
            </Tag>
          </Link>
        </div>
      </div>
    </section>
  );
}
