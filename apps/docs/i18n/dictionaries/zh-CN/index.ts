/**
 * 中文字典（默认 / 类型源）
 *
 * 这份对象同时承担两个角色：
 *   1. 运行时被 getDictionary('zh-CN') 取用，渲染中文 UI；
 *   2. 通过 `as const` 推导 `Dictionary` 类型，要求 en-US 实现同一形状。
 *
 * 因此向这里追加新字段时，TS 会自动要求 en-US 同步补齐 — 缺译即编译报错。
 *
 * 翻译口径：
 *   - 组件名 / API prop 名 / TS 类型字面量 / demo 内可见 label / 代码示例 全部保留英文
 *   - 仅展示性文案中文化（侧边栏分组、首页 lede / 说明、组件页 lede / 区块标题 / 解说 / API description）
 */

import { alertZh } from './components/alert';
import { avatarZh } from './components/avatar';
import { backtopZh } from './components/backtop';
import { badgeZh } from './components/badge';
import { breadcrumbZh } from './components/breadcrumb';
import { buttonZh } from './components/button';
import { cardZh } from './components/card';
import { carouselZh } from './components/carousel';
import { checkboxZh } from './components/checkbox';
import { datepickerZh } from './components/datepicker';
import { dividerZh } from './components/divider';
import { drawerZh } from './components/drawer';
import { dropdownZh } from './components/dropdown';
import { emptyZh } from './components/empty';
import { formZh } from './components/form';
import { inputZh } from './components/input';
import { modalZh } from './components/modal';
import { numberinputZh } from './components/numberinput';
import { paginationZh } from './components/pagination';
import { popoverZh } from './components/popover';
import { progressZh } from './components/progress';
import { radioZh } from './components/radio';
import { resultZh } from './components/result';
import { selectZh } from './components/select';
import { skeletonZh } from './components/skeleton';
import { sliderZh } from './components/slider';
import { spinnerZh } from './components/spinner';
import { switchZh } from './components/switch';
import { tabsZh } from './components/tabs';
import { tagZh } from './components/tag';
import { textareaZh } from './components/textarea';
import { timelineZh } from './components/timeline';
import { toastZh } from './components/toast';
import { tooltipZh } from './components/tooltip';

/** 与路由 slug 一一对应的组件键（小写）。 */
export const componentSlugs = [
  'alert',
  'avatar',
  'backtop',
  'badge',
  'breadcrumb',
  'button',
  'card',
  'carousel',
  'checkbox',
  'datepicker',
  'divider',
  'drawer',
  'dropdown',
  'empty',
  'form',
  'input',
  'modal',
  'numberinput',
  'pagination',
  'popover',
  'progress',
  'radio',
  'result',
  'select',
  'skeleton',
  'slider',
  'spinner',
  'switch',
  'tabs',
  'tag',
  'textarea',
  'timeline',
  'toast',
  'tooltip',
] as const;

export type ComponentSlug = (typeof componentSlugs)[number];

/**
 * 单个组件页文档字典的形状。
 */
export type ComponentDoc = {
  title: string;
  lede: string;
  sections: Record<string, string>;
  notes: Record<string, string>;
  api: {
    headers: { name: string; type: string; default: string; description: string };
    rows: Record<string, { description: string }>;
  };
  footerNote?: string;
};

/**
 * Dictionary 形状（手写一份显式 type，比 `typeof zhCN as const` 更宽松、
 * 也比 satisfies 推导的窄字面量类型更友好 —— 字段值仍是 string，
 * 但所有键 / 嵌套结构都被强约束，缺译即报错）。
 */
export type Dictionary = {
  meta: { title: string; description: string };
  nav: {
    brand: string;
    gettingStarted: string;
    introduction: string;
    groups: {
      general: string;
      layout: string;
      navigation: string;
      dataEntry: string;
      dataDisplay: string;
      feedback: string;
      other: string;
    };
  };
  topbar: {
    localeSwitcher: {
      label: string;
      zh: string;
      en: string;
    };
  };
  home: {
    slogan: string;
    ledeBefore: string;
    ledeCode: string;
    ledeAfter: string;
    components: string;
    statusLine: string;
    items: Record<ComponentSlug, { name: string; desc: string }>;
    hero: {
      badge: string;
      titleLine1: string;
      titleAccent: string;
      titleLine2: string;
      tagline: string;
      ctaPrimary: string;
      ctaSecondary: string;
      installCommand: string;
      installCopyHint: string;
      meta: string;
      stickyDraftLabel: string;
      stickyToastTitle: string;
      stickyToastBody: string;
      stickyCardTitle: string;
      stickyCardBody1: string;
      stickyCardBody2: string;
      stickyCardBody3: string;
      stickyTagPrefix: string;
      stickyTagName: string;
    };
    quickStart: {
      kicker: string;
      title: string;
      subtitle: string;
      steps: {
        install: { stepLabel: string; title: string; code: string; description: string };
        tokens: { stepLabel: string; title: string; code: string; description: string };
        filters: { stepLabel: string; title: string; code: string; description: string };
        draw: { stepLabel: string; title: string; code: string; description: string };
      };
    };
    why: {
      kicker: string;
      title: string;
      subtitle: string;
      cards: {
        craft: { title: string; body: string };
        zeroRuntime: { title: string; body: string };
        production: { title: string; body: string };
      };
    };
    showcase: {
      kicker: string;
      title: string;
      subtitle: string;
      filters: {
        all: string;
        dataEntry: string;
        feedback: string;
        navigation: string;
        overlay: string;
        layout: string;
      };
      previews: {
        button: { title: string; description: string; demoLabel: string };
        input: { title: string; description: string; demoPlaceholder: string };
        toast: { title: string; description: string; demoMessage: string };
        modal: { title: string; description: string; demoTitle: string; demoBody: string };
        tabs: { title: string; description: string; tab1: string; tab2: string };
        tooltip: { title: string; description: string; demoLabel: string };
        switch: { title: string; description: string };
        card: { title: string; description: string; demoTitle: string; demoBody: string };
        select: { title: string; description: string; demoPlaceholder: string };
        drawer: { title: string; description: string; demoLabel: string };
        breadcrumb: { title: string; description: string; demoHome: string; demoComponents: string; demoCurrent: string };
        avatar: { title: string; description: string };
      };
      viewAll: string;
    };
    footer: {
      brandTagline: string;
      license: string;
      docs: { title: string; quickStart: string; components: string; theming: string; changelog: string };
      community: { title: string; github: string; issues: string; discussions: string; contribute: string };
      more: { title: string; releases: string; designKit: string; friends: string };
      copyright: string;
      madeWith: string;
    };
  };
  components: Partial<Record<ComponentSlug, ComponentDoc>>;
};

export const zhCN: Dictionary = {
  meta: {
    title: 'scribble-ui — 手绘风 React 组件库',
    description: '一套手绘风 React 组件库 —— 便利贴遇见白板速写。',
  },

  nav: {
    brand: 'scribble-ui-react',
    gettingStarted: '开始使用',
    introduction: '简介',
    groups: {
      general: '基础',
      layout: '布局',
      navigation: '导航',
      dataEntry: '数据录入',
      dataDisplay: '数据展示',
      feedback: '反馈',
      other: '其他',
    },
  },

  topbar: {
    localeSwitcher: {
      label: '语言',
      zh: '中文',
      en: 'English',
    },
  },

  home: {
    slogan: '一套手绘风 React 组件库 —— 便利贴遇见白板速写。',
    ledeBefore: '欢迎。这里是 ',
    ledeCode: 'scribble-ui-react',
    ledeAfter:
      ' 的文档站。这是一套小巧的 React 组件库，偏爱温暖的米白胜过商务蓝、不规则边角胜过完美矩形、硬朗投影胜过 Material 高度。',
    components: '组件',
    statusLine:
      '按 7 个分类（基础 · 布局 · 导航 · 数据录入 · 数据展示 · 反馈 · 其他）组织，与 Ant Design / Arco 的分类约定保持一致。',
    items: {
      alert: { name: 'Alert', desc: '— 内联反馈条，4 种变体，可关闭，可切换 banner 模式。' },
      avatar: { name: 'Avatar', desc: '— 圆形 / 方形便利贴风格头像，支持图片回退与首字母自动派生。' },
      backtop: { name: 'BackTop', desc: '— 悬浮回到顶部按钮，支持滚动阈值显示、平滑滚动与作用域容器。' },
      badge: { name: 'Badge', desc: '— 独立或包裹型徽标，支持计数、点状、超量折叠与 4 个方位。' },
      breadcrumb: { name: 'Breadcrumb', desc: '— 层级路径，items 与组合两种 API、自定义分隔符与中段省略。' },
      button: { name: 'Button', desc: '— 摇晃感、便利贴风格的行动召唤按钮。' },
      card: { name: 'Card', desc: '— 纸张或便利贴表面，可切换为可交互模式。' },
      carousel: { name: 'Carousel', desc: '— 手绘风内容轮播，支持滑动 / 淡入切换、自动播放、拖拽与键盘导航。' },
      checkbox: { name: 'Checkbox', desc: '— 受控 / 非受控、半选状态，配套 CheckboxGroup 辅助组件。' },
      datepicker: { name: 'DatePicker', desc: '— 日历下拉选择器，支持 portal 弹层、键盘月年导航、最值禁用与本地化标签。' },
      divider: { name: 'Divider', desc: '— 横向 / 纵向分隔线，支持实线、虚线与手绘波浪线。' },
      drawer: { name: 'Drawer', desc: '— 任意边缘锚定的侧滑面板，支持焦点陷阱、滚动锁定与滑入动效。' },
      dropdown: { name: 'Dropdown', desc: '— 菜单浮层，8 种位置、点击 / 悬停 / 右键三种触发与 roving-tabindex 键盘导航。' },
      empty: { name: 'Empty', desc: '— 手绘风空状态占位，适用于空列表、搜索无果与首次使用场景。' },
      form: { name: 'Form', desc: '— 标签 / 必填标记 / 错误 / 帮助文案的视觉外壳。状态自带（推荐 react-hook-form + zod）。' },
      input: { name: 'Input', desc: '— 文本输入框，支持前 / 后缀槽位、可清除与错误态。' },
      modal: { name: 'Modal', desc: '— portal 化对话框，自带焦点陷阱、ESC + 蒙层关闭与滚动锁定。' },
      numberinput: { name: 'NumberInput', desc: '— 数字输入框，支持 ± 步进器、键盘 ↑/↓ + Shift/Alt 修饰、最值钳制与精度。' },
      pagination: { name: 'Pagination', desc: '— 数据驱动分页器，支持智能省略折叠、simple / small 变体与完整可访问性。' },
      popover: { name: 'Popover', desc: '— 可交互浮层，支持标题 / 页脚、外部点击关闭与自动翻转。' },
      progress: { name: 'Progress', desc: '— 线性或环形进度，支持状态色、文字标签与不确定模式。' },
      radio: { name: 'Radio', desc: '— 与 RadioGroup 配合，统一 name、布局与互斥选择。' },
      result: { name: 'Result', desc: '— 整页反馈页面，覆盖成功、失败与 HTTP 错误路由。' },
      select: { name: 'Select', desc: '— portal 化 listbox 下拉，支持键盘导航、首字母搜索与自动翻转。' },
      skeleton: { name: 'Skeleton', desc: '— 文本 / 矩形 / 圆形加载占位符，支持脉冲或波浪动画。' },
      slider: { name: 'Slider', desc: '— 单值或范围选择器，支持刻度、便利贴 tooltip、纵向模式与完整键盘导航。' },
      spinner: { name: 'Spinner', desc: '— 圆环、点状或手绘铅笔三种加载器，自动继承 currentColor。' },
      switch: { name: 'Switch', desc: '— 可访问的开 / 关切换器，含弹跳手柄与三档尺寸。' },
      tabs: { name: 'Tabs', desc: '— 可访问的页签导航，支持下划线 / 卡片 / 胶囊三种变体与 roving-tabindex 键盘导航。' },
      tag: { name: 'Tag', desc: '— 小型标签，含状态色与便利贴色，可选 ✕ 关闭。' },
      textarea: { name: 'Textarea', desc: '— 多行输入框，支持自动高度、字符计数与帮助文案。' },
      timeline: { name: 'Timeline', desc: '— 纵向事件带，支持左 / 右 / 交替模式与 5 种状态点。' },
      toast: { name: 'Toast', desc: '— 命令式通知，6 个出现位置、悬停暂停与多种变体。' },
      tooltip: { name: 'Tooltip', desc: '— portal 化气泡，支持悬停 + 聚焦触发、自动翻转与点击切换。' },
    },

    hero: {
      badge: 'v0.4 · 35 个手绘组件已上线',
      titleLine1: '一套看起来',
      titleAccent: '不老实',
      titleLine2: '的 React UI 库。',
      tagline:
        '手绘纸质背景 · 手书笔迹 · 硬阴影偏移。让你的原型与内部工具不再跳 Material 三件套。零运行时，按 token 接入，SSR 友好。',
      ctaPrimary: '快速开始',
      ctaSecondary: '浏览组件',
      installCommand: 'pnpm add scribble-ui',
      installCopyHint: '复制',
      meta: 'MIT · React 18+ · 支持 Tree-shake · 零运行时',
      stickyDraftLabel: 'Save Draft',
      stickyToastTitle: '保存成功',
      stickyToastBody: '草稿已存好，去吃午餐吧。',
      stickyCardTitle: '周报 · W22',
      stickyCardBody1: '1. 重构 Modal API',
      stickyCardBody2: '2. 补齐 ToC scroll-spy',
      stickyCardBody3: '3. 重画 Logo（就在这里）',
      stickyTagPrefix: '# new ·',
      stickyTagName: 'Tooltip',
    },

    quickStart: {
      kicker: 'Quick Start',
      title: '四步上身。不必读 3000 字 README',
      subtitle: '从安装到画出第一个按钮，大约花你一杯咖啡的时间。',
      steps: {
        install: {
          stepLabel: '1',
          title: '安装',
          code: '$ pnpm add scribble-ui',
          description: 'npm / yarn / bun 同样可用。依赖 React 18+。',
        },
        tokens: {
          stepLabel: '2',
          title: '接入 tokens',
          code: "import 'scribble-ui-react/styles/tokens.css';\nimport 'scribble-ui-react/styles/components.css';",
          description: '两行 CSS 导入，主题靠 CSS Variables 调。',
        },
        filters: {
          stepLabel: '3',
          title: '挂上 SVG 滤镜',
          code: '<HandDrawnFilters />',
          description: '在根组件挂一次。全局只要一份。',
        },
        draw: {
          stepLabel: '4',
          title: '开画',
          code: '<Button variant="primary">Hi</Button>',
          description: '任意组件拿过来就用。记得加个微笑。',
        },
      },
    },

    why: {
      kicker: 'Why scribble-ui',
      title: '不是另一个带阴影的 Material clone',
      subtitle: '为了让原型、内部工具、设计资源库里那些"严肃但让人犯困"的界面，重新拥有人味。',
      cards: {
        craft: {
          title: '手作手感、设计师调教过',
          body: '每个边框都是 SVG turbulence 手动调出来的 wobble，阴影是硬偏移不是高斯模糊，微旋转什么量都细心调过。',
        },
        zeroRuntime: {
          title: '零运行时 · 只是 CSS 和一份 SVG',
          body: '所有样式走 CSS Variables 和 SVG filter，零运行时开销。你现有的主题不被劫持，只是多了一套选项。',
        },
        production: {
          title: 'i18n / SSR / Tree-shake 全套在线',
          body: '内置中 / 英双语字典，Next.js App Router 友好，ESM 按需引入，安全地拼进生产项目。',
        },
      },
    },

    showcase: {
      kicker: '// Components',
      title: '35+ 个组件，挑顺手的拿走',
      subtitle: '每一个都自带便利贴黄、毛笔黑边和那点儿手抖。复制即可使用。',
      filters: {
        all: '全部 (35)',
        dataEntry: '表单输入',
        feedback: '反馈提示',
        navigation: '导航',
        overlay: '浮层弹窗',
        layout: '布局排版',
      },
      previews: {
        button: {
          title: 'Button',
          description: '4 种语义 × 3 个尺寸，带加载状态。',
          demoLabel: '点我',
        },
        input: {
          title: 'Input',
          description: '受控与非受控，内置清除、错误提示。',
          demoPlaceholder: '贴你的名字…',
        },
        toast: {
          title: 'Toast',
          description: '4 种状态、堆叠动画、自动关闭。',
          demoMessage: '已保存',
        },
        modal: {
          title: 'Modal',
          description: '点击 / ESC 关闭、焦点陷阱、能堆叠。',
          demoTitle: '确认吗？',
          demoBody: '请再看一眼。',
        },
        tabs: {
          title: 'Tabs',
          description: '受控 / 非受控，箭头键切换。',
          tab1: '查看',
          tab2: '编辑',
        },
        tooltip: {
          title: 'Tooltip',
          description: '智能避让、延迟显示、指针箭头。',
          demoLabel: '提示你一下',
        },
        switch: {
          title: 'Switch',
          description: '受控 / 非受控，切换时带点弹跳。',
        },
        card: {
          title: 'Card',
          description: 'Header / Body / Footer 插槽，能贴胶带。',
          demoTitle: '今日闲聊',
          demoBody: '天气不错。',
        },
        select: {
          title: 'Select',
          description: '下拉带搜索、快捷键选中。',
          demoPlaceholder: '选个颜色…',
        },
        drawer: {
          title: 'Drawer',
          description: '四边抽屉、背景遮罩、支持手势。',
          demoLabel: '菜单',
        },
        breadcrumb: {
          title: 'Breadcrumb',
          description: '面包屑导航、自定义分隔符。',
          demoHome: '首页',
          demoComponents: '组件',
          demoCurrent: 'Button',
        },
        avatar: {
          title: 'Avatar',
          description: '图片头像 / 文字占位 / 堆叠组。',
        },
      },
      viewAll: '看看全部 35 个组件 →',
    },

    footer: {
      brandTagline: '手绘风的 React 组件库。便利贴黄 + 不对称圆角 + 硬阴影偏移。',
      license: '公开 · 免费 · MIT License',
      docs: {
        title: '文档',
        quickStart: '快速开始',
        components: '组件总览',
        theming: '主题定制',
        changelog: '变更记录',
      },
      community: {
        title: '社区',
        github: 'GitHub',
        issues: 'Issues',
        discussions: 'Discussions',
        contribute: '贡献指南',
      },
      more: {
        title: '更多',
        releases: '发布日志',
        designKit: '设计资源',
        friends: '朋友链接',
      },
      copyright: '© 2026 scribble-ui · 由设计师 + 工程师在咖啡馆画出来。',
      madeWith: '手绘 ❤ on a yellow notepad',
    },
  },

  /**
   * 各组件页文档字典。
   * 使用 Partial 是为了允许逐页迭代时部分组件可暂缺，TypeScript 不会强制
   * 一次性给出全部 slug 的实现。
   */
  components: {
    alert: alertZh,
    avatar: avatarZh,
    backtop: backtopZh,
    badge: badgeZh,
    breadcrumb: breadcrumbZh,
    button: buttonZh,
    card: cardZh,
    carousel: carouselZh,
    checkbox: checkboxZh,
    datepicker: datepickerZh,
    divider: dividerZh,
    drawer: drawerZh,
    dropdown: dropdownZh,
    empty: emptyZh,
    form: formZh,
    input: inputZh,
    modal: modalZh,
    numberinput: numberinputZh,
    pagination: paginationZh,
    popover: popoverZh,
    progress: progressZh,
    radio: radioZh,
    result: resultZh,
    select: selectZh,
    skeleton: skeletonZh,
    slider: sliderZh,
    spinner: spinnerZh,
    switch: switchZh,
    tabs: tabsZh,
    tag: tagZh,
    textarea: textareaZh,
    timeline: timelineZh,
    toast: toastZh,
    tooltip: tooltipZh,
  },
};
