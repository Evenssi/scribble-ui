/**
 * English dictionary.
 *
 * MUST keep the same shape as `zh-CN` — the type alias `Dictionary` is
 * derived from the Chinese dictionary, so any drift here is caught at
 * compile time.
 */

import type { Dictionary } from '../zh-CN';
import { alertEn } from './components/alert';
import { avatarEn } from './components/avatar';
import { backtopEn } from './components/backtop';
import { badgeEn } from './components/badge';
import { breadcrumbEn } from './components/breadcrumb';
import { buttonEn } from './components/button';
import { cardEn } from './components/card';
import { carouselEn } from './components/carousel';
import { checkboxEn } from './components/checkbox';
import { datepickerEn } from './components/datepicker';
import { dividerEn } from './components/divider';
import { drawerEn } from './components/drawer';
import { dropdownEn } from './components/dropdown';
import { emptyEn } from './components/empty';
import { formEn } from './components/form';
import { inputEn } from './components/input';
import { modalEn } from './components/modal';
import { numberinputEn } from './components/numberinput';
import { paginationEn } from './components/pagination';
import { popoverEn } from './components/popover';
import { progressEn } from './components/progress';
import { radioEn } from './components/radio';
import { resultEn } from './components/result';
import { selectEn } from './components/select';
import { skeletonEn } from './components/skeleton';
import { sliderEn } from './components/slider';
import { spinnerEn } from './components/spinner';
import { switchEn } from './components/switch';
import { tabsEn } from './components/tabs';
import { tagEn } from './components/tag';
import { textareaEn } from './components/textarea';
import { timelineEn } from './components/timeline';
import { toastEn } from './components/toast';
import { tooltipEn } from './components/tooltip';

export const enUS: Dictionary = {
  meta: {
    title: 'scribble-ui — Hand-drawn React component library',
    description:
      'A hand-drawn React component library — sticky notes meet whiteboard sketches.',
  },

  nav: {
    brand: 'scribble-ui-react',
    gettingStarted: 'Getting started',
    introduction: 'Introduction',
    groups: {
      general: 'General',
      layout: 'Layout',
      navigation: 'Navigation',
      dataEntry: 'Data Entry',
      dataDisplay: 'Data Display',
      feedback: 'Feedback',
      other: 'Other',
    },
  },

  topbar: {
    localeSwitcher: {
      label: 'Language',
      zh: '中文',
      en: 'English',
    },
  },

  home: {
    slogan:
      'A hand-drawn React component library — sticky notes meet whiteboard sketches.',
    ledeBefore: 'Welcome. This is the documentation for ',
    ledeCode: 'scribble-ui-react',
    ledeAfter:
      ', a small React component library that prefers warm off-white over corporate blue, asymmetric corners over perfect rectangles, and hard offset shadows over Material elevation.',
    components: 'Components',
    statusLine:
      'Organized into 7 categories (General · Layout · Navigation · Data Entry · Data Display · Feedback · Other), aligned with Ant Design / Arco conventions.',
    items: {
      alert: { name: 'Alert', desc: '— static inline feedback strip with 4 variants, closable and banner modes.' },
      avatar: { name: 'Avatar', desc: '— circle/square sticky-note avatar with image fallback and auto initials.' },
      backtop: { name: 'BackTop', desc: '— floating back-to-top button with threshold visibility, smooth scroll and scoped containers.' },
      badge: { name: 'Badge', desc: '— standalone or wrapper badge with count, dot, max overflow and 4 placements.' },
      breadcrumb: { name: 'Breadcrumb', desc: '— hierarchical trail with items + composition APIs, custom separators and mid-path ellipsis.' },
      button: { name: 'Button', desc: '— wobbly, sticky-note styled call to action.' },
      card: { name: 'Card', desc: '— paper or sticky-note surface with optional interactive mode.' },
      carousel: { name: 'Carousel', desc: '— hand-drawn content rotator with slide / fade transitions, autoplay, drag and keyboard nav.' },
      checkbox: { name: 'Checkbox', desc: '— controlled/uncontrolled, indeterminate, plus a CheckboxGroup helper.' },
      datepicker: { name: 'DatePicker', desc: '— calendar dropdown with portalled popup, keyboard month/year nav, min/max disabling and locale labels.' },
      divider: { name: 'Divider', desc: '— horizontal/vertical separator with solid, dashed or hand-drawn wavy lines.' },
      drawer: { name: 'Drawer', desc: '— side-anchored panel from any edge, with focus trap, scroll lock and slide-in.' },
      dropdown: { name: 'Dropdown', desc: '— menu overlay with 8 placements, click / hover / contextMenu triggers and roving-tabindex keyboard nav.' },
      empty: { name: 'Empty', desc: '— hand-drawn placeholder for blank lists, search misses and first-run states.' },
      form: { name: 'Form', desc: '— visual shell for labels, required marks, errors and helpers. Bring your own state (react-hook-form + zod recommended).' },
      input: { name: 'Input', desc: '— text field with prefix/suffix slots, clearable, error states.' },
      modal: { name: 'Modal', desc: '— portalled dialog with focus trap, ESC + overlay close, and scroll lock.' },
      numberinput: { name: 'NumberInput', desc: '— numeric field with ± steppers, keyboard ↑/↓ + Shift/Alt modifiers, min/max clamp and precision.' },
      pagination: { name: 'Pagination', desc: '— data-driven page navigator with smart ellipsis folding, simple / small variants and full a11y.' },
      popover: { name: 'Popover', desc: '— interactive floating panel with title/footer, click-outside dismiss and auto-flip.' },
      progress: { name: 'Progress', desc: '— line or circle progress with status colors, labels and indeterminate mode.' },
      radio: { name: 'Radio', desc: '— paired with RadioGroup for shared name, layout and exclusive selection.' },
      result: { name: 'Result', desc: '— full-page feedback surface for success, failure and HTTP error routes.' },
      select: { name: 'Select', desc: '— portalled listbox dropdown with keyboard nav, typeahead and auto-flip.' },
      skeleton: { name: 'Skeleton', desc: '— text/rect/circle loading placeholder with pulse or wave animation.' },
      slider: { name: 'Slider', desc: '— single or range value picker with marks, sticky-note tooltip, vertical mode and full keyboard nav.' },
      spinner: { name: 'Spinner', desc: '— ring, dots or hand-drawn pencil loader inheriting currentColor.' },
      switch: { name: 'Switch', desc: '— accessible on/off toggle with bouncy thumb and three sizes.' },
      tabs: { name: 'Tabs', desc: '— accessible tabbed navigation with underline / card / pill variants and roving-tabindex keyboard nav.' },
      tag: { name: 'Tag', desc: '— small label with status & sticky-note colors, optional ✕ to remove.' },
      textarea: { name: 'Textarea', desc: '— multi-line input with auto-resize, character count and helper text.' },
      timeline: { name: 'Timeline', desc: '— vertical event ribbon with left / right / alternate modes and 5 status dots.' },
      toast: { name: 'Toast', desc: '— imperative notifications with 6 placements, hover-pause and variants.' },
      tooltip: { name: 'Tooltip', desc: '— portalled bubble with hover + focus triggers, auto-flip and click toggle.' },
    },

    hero: {
      badge: 'v0.4 · 35 hand-drawn components shipped',
      titleLine1: 'A React UI kit',
      titleAccent: 'with the wobble',
      titleLine2: 'left in.',
      tagline:
        'Paper background, ink strokes, hard offset shadows. So your prototypes and internal tools stop looking like the same Material trio. Zero runtime, token-driven, SSR friendly.',
      ctaPrimary: 'Get Started',
      ctaSecondary: 'Browse Components',
      installCommand: 'pnpm add scribble-ui',
      installCopyHint: 'Copy',
      meta: 'MIT · React 18+ · Tree-shakable · Zero runtime',
      stickyDraftLabel: 'Save Draft',
      stickyToastTitle: 'Saved!',
      stickyToastBody: 'Draft tucked away. Go grab lunch.',
      stickyCardTitle: 'Weekly · W22',
      stickyCardBody1: '1. Refactor Modal API',
      stickyCardBody2: '2. Fix ToC scroll-spy',
      stickyCardBody3: '3. Redraw the logo (it lives here)',
      stickyTagPrefix: '# new ·',
      stickyTagName: 'Tooltip',
    },

    quickStart: {
      kicker: 'Quick Start',
      title: 'Four steps. No 3000-word README.',
      subtitle: 'From install to first button in roughly one cup of coffee.',
      steps: {
        install: {
          stepLabel: '1',
          title: 'Install',
          code: '$ pnpm add scribble-ui',
          description: 'npm / yarn / bun all work. Requires React 18+.',
        },
        tokens: {
          stepLabel: '2',
          title: 'Wire up tokens',
          code: "import 'scribble-ui-react/styles/tokens.css';\nimport 'scribble-ui-react/styles/components.css';",
          description: 'Two CSS imports. Theming runs through CSS variables.',
        },
        filters: {
          stepLabel: '3',
          title: 'Mount the SVG filters',
          code: '<HandDrawnFilters />',
          description: 'Drop in once at the app root. Global, only need one.',
        },
        draw: {
          stepLabel: '4',
          title: 'Start drawing',
          code: '<Button variant="primary">Hi</Button>',
          description: 'Pick any component and use it. Add a smile while you are at it.',
        },
      },
    },

    why: {
      kicker: 'Why scribble-ui',
      title: 'Not another shadowed Material clone',
      subtitle:
        'Built so prototypes, internal tools and design resources stop feeling "serious but boring". Bring the human back in.',
      cards: {
        craft: {
          title: 'Crafted, hand-tuned, on purpose',
          body: 'Every border is hand-tuned via SVG turbulence; shadows are hard offsets, not gaussian blurs; rotation amounts are dialled in by hand.',
        },
        zeroRuntime: {
          title: 'Zero runtime — just CSS and one SVG',
          body: 'All styling rides on CSS variables and one SVG filter. Zero runtime cost. Your existing theme is not hijacked — it just gets one more option.',
        },
        production: {
          title: 'i18n / SSR / Tree-shake all online',
          body: 'Built-in EN/ZH dictionaries, Next.js App Router friendly, ESM tree-shake on demand. Safe to ship to production.',
        },
      },
    },

    showcase: {
      kicker: '// Components',
      title: '35+ components, grab the ones you need',
      subtitle: 'Each one ships with sticky-note yellow, ink-black borders and a touch of jitter. Copy and use.',
      filters: {
        all: 'All (35)',
        dataEntry: 'Data Entry',
        feedback: 'Feedback',
        navigation: 'Navigation',
        overlay: 'Overlay',
        layout: 'Layout',
      },
      previews: {
        button: {
          title: 'Button',
          description: '4 variants × 3 sizes, with a loading state.',
          demoLabel: 'Click me',
        },
        input: {
          title: 'Input',
          description: 'Controlled & uncontrolled, with clear and error states.',
          demoPlaceholder: 'Drop your name…',
        },
        toast: {
          title: 'Toast',
          description: '4 statuses, stacked animation, auto-dismiss.',
          demoMessage: 'Saved',
        },
        modal: {
          title: 'Modal',
          description: 'Click / ESC close, focus trap, stackable.',
          demoTitle: 'Are you sure?',
          demoBody: 'Take one more look.',
        },
        tabs: {
          title: 'Tabs',
          description: 'Controlled / uncontrolled, arrow-key navigation.',
          tab1: 'Preview',
          tab2: 'Edit',
        },
        tooltip: {
          title: 'Tooltip',
          description: 'Smart flipping, delayed show, pointer arrow.',
          demoLabel: 'Heads up',
        },
        switch: {
          title: 'Switch',
          description: 'Controlled / uncontrolled, with a tiny bounce on toggle.',
        },
        card: {
          title: 'Card',
          description: 'Header / Body / Footer slots, supports tape decals.',
          demoTitle: 'Today\u2019s note',
          demoBody: 'Weather is fine.',
        },
        select: {
          title: 'Select',
          description: 'Dropdown with search and keyboard typeahead.',
          demoPlaceholder: 'Pick a color…',
        },
        drawer: {
          title: 'Drawer',
          description: 'Side-anchored panel, scrim background, gesture support.',
          demoLabel: 'Menu',
        },
        breadcrumb: {
          title: 'Breadcrumb',
          description: 'Hierarchical trail with custom separators.',
          demoHome: 'Home',
          demoComponents: 'Components',
          demoCurrent: 'Button',
        },
        avatar: {
          title: 'Avatar',
          description: 'Image avatar / initials / stacked group.',
        },
      },
      viewAll: 'See all 35 components →',
    },

    footer: {
      brandTagline:
        'A hand-drawn React UI library. Sticky-note yellow + asymmetric corners + hard offset shadows.',
      license: 'Open · Free · MIT License',
      docs: {
        title: 'Docs',
        quickStart: 'Quick Start',
        components: 'Components',
        theming: 'Theming',
        changelog: 'Changelog',
      },
      community: {
        title: 'Community',
        github: 'GitHub',
        issues: 'Issues',
        discussions: 'Discussions',
        contribute: 'Contributing',
      },
      more: {
        title: 'More',
        releases: 'Releases',
        designKit: 'Design Kit',
        friends: 'Friends',
      },
      copyright: '© 2026 scribble-ui · Drawn by a designer + an engineer in a coffee shop.',
      madeWith: 'Hand-drawn ❤ on a yellow notepad',
    },
  },

  components: {
    alert: alertEn,
    avatar: avatarEn,
    backtop: backtopEn,
    badge: badgeEn,
    breadcrumb: breadcrumbEn,
    button: buttonEn,
    card: cardEn,
    carousel: carouselEn,
    checkbox: checkboxEn,
    datepicker: datepickerEn,
    divider: dividerEn,
    drawer: drawerEn,
    dropdown: dropdownEn,
    empty: emptyEn,
    form: formEn,
    input: inputEn,
    modal: modalEn,
    numberinput: numberinputEn,
    pagination: paginationEn,
    popover: popoverEn,
    progress: progressEn,
    radio: radioEn,
    result: resultEn,
    select: selectEn,
    skeleton: skeletonEn,
    slider: sliderEn,
    spinner: spinnerEn,
    switch: switchEn,
    tabs: tabsEn,
    tag: tagEn,
    textarea: textareaEn,
    timeline: timelineEn,
    toast: toastEn,
    tooltip: tooltipEn,
  },
};
