import type { AppPrice, AppSlug } from "@/data/apps";

export type HeroKpi = {
  label: string;
  value: string;
  change: string;
  up: boolean;
};

export type HeroDatabaseRow = {
  id: string;
  name: string;
  email: string;
  status: "active" | "draft";
};

export type HeroLanguageLine = {
  code: "JA" | "EN" | "MN";
  line: string;
};

// サービスページ — 「選ばれる × 楽になる」2本柱構成(ビフォー→アフター形式)
export type ServicesStep = {
  title: string;
  description: string;
};

export type ServicesFaqItem = {
  question: string;
  answer: string;
};

export type ServicesBeforeAfter = {
  before: string;
  after: string;
};

export type ServicesProof = {
  name: string;
  description: string;
  href?: string;
};

export type ServicesPillar = {
  name: string;
  tagline: string;
  lead: string;
  beforeAfter: ServicesBeforeAfter[];
  forms: string[];
  proofs: ServicesProof[];
  price: string;
  timeline: string;
};

export type ServicesPackage = {
  name: string;
  description: string;
  price: string;
  timeline: string;
  features: string[];
  recommended?: boolean;
};

export type ServicesContent = {
  /** 「仕事のご相談」のページ。自分のアプリが主で、受ける仕事は 1 ページに縮めた */
  work: {
    title: string;
    description: string;
    itemsTitle: string;
    items: { title: string; text: string }[];
    cta: string;
    casesLink: string;
  };
  title: string;
  intro: string[];
  ctaLabel: string;

  labels: {
    before: string;
    after: string;
    forms: string;
    proofs: string;
    price: string;
  };

  pillars: ServicesPillar[];

  packages?: {
    eyebrow: string;
    title: string;
    description: string;
    recommendedLabel: string;
    items: ServicesPackage[];
  };

  care: {
    title: string;
    description: string;
    price: string;
    details?: string[];
  };

  process: {
    title: string;
    steps: ServicesStep[];
  };

  faq: {
    title: string;
    items: ServicesFaqItem[];
  };

  bottomCtaTitle: string;
  bottomCtaText: string;
};

export type ProjectStatus = "Completed" | "In Progress";

export type ProjectMessageItem = {
  title: string;
  description: string;
  summary: string;
  scope: string;
  focus: string;
  caseStudy?: string;
  /** 成果タグ(ベネフィット語) — カード表面に表示 */
  tags?: string[];
  /** クライアント名(実案件のみ) */
  client?: string;
  /** 制作期間(例: "3週間") */
  duration?: string;
  /** 制作の裏側 — 一番悩んだところ等の人間味1行 */
  behind?: string;
};

export type WipMessageItem = {
  title: string;
  description: string;
};

export type ProjectsContent = {
  eyebrow: string;
  titleA: string;
  titleB: string;
  description: string;
  featuredEyebrow: string;
  featuredTitle: string;
  otherEyebrow: string;
  otherTitle: string;
  featuredBadge: string;
  /** 実案件 / 自社プロダクト / 制作例 のバッジ表示名 */
  kindLabels: {
    client: string;
    product: string;
    sample: string;
  };
  /** Websites / Apps の2レーン見出し */
  laneLabels: {
    website: string;
    app: string;
  };
  liveLabel: string;
  openLive: string;
  detailHint: string;
  liveDemo: string;
  viewCode: string;
  caseStudy: string;
  scopeLabel: string;
  focusLabel: string;
  /** 「制作の裏側」ラベル(モーダル内の人間味コーナー) */
  behindLabel: string;
  wipTitle: string;
  wipStatus: string;
  status: Record<ProjectStatus, string>;

  // projectItems の slug を key として使う
  // 新しい project を追加しても、types.ts の修正は不要
  items: Record<string, ProjectMessageItem>;

  wip: {
    items: Record<string, WipMessageItem>;
  };
};

export type AppMessageItem = {
  name: string;
  /** 何のアプリかを短く。ほかのアプリの一覧とページの title に使う */
  kind: string;
  /** ひとこと。App Store のサブタイトルに合わせる */
  tagline: string;
  /** 2〜3文の説明。ホームとアプリのページの書き出し */
  summary: string;
  scope: string;
  focus: string;
  /** 制作の裏側。書けることがあるアプリだけ */
  behind?: string;
  /** あるアプリだけ、ページを「約束 → 章 → 質問 → もう一度ボタン」の並びで見せる */
  story?: AppStory;
};

// アプリのページの並び (広告から来た人向け)。
// 約束 = 動詞で言い切る 2〜3 行。章 = 1 つの動作と、それが分かる画面 1 枚 (public/apps/<slug>/screens/ の何枚目か)。
// 質問 = 来た人が気にすること (お金・端末・データ・始め方)。
export type AppStory = {
  promise: readonly string[];
  chapters: readonly { title: string; body: string; screen: 1 | 2 | 3 }[];
  faq: readonly { question: string; answer: string }[];
};

// 自分のアプリ (data/apps.ts) の文。ホームの段とアプリのページで使う
export type AppsContent = {
  /** ホームの見出しと説明 */
  title: string;
  description: string;
  statusReleased: string;
  statusComing: string;
  /** アプリのページへのリンク */
  detailLink: string;
  storeLink: string;
  webLink: string;
  /** 公開前のアプリのページに、App Store のボタンの代わりに出す文 */
  comingNote: string;
  /** ストア画像の一覧の読み上げ名 */
  shotsLabel: (name: string) => string;
  /** ページの title */
  metaTitle: (name: string, kind: string) => string;
  factLabels: {
    platform: string;
    price: string;
    languages: string;
  };
  platform: string;
  priceLabels: Record<AppPrice, string>;
  /** アプリの画面の言語の名前。listSeparator でつなぐ */
  languageNames: { ja: string; en: string; mn: string };
  listSeparator: string;
  supportLink: string;
  othersTitle: string;
  /** 1 枚目の紹介動画の読み上げ名 */
  videoLabel: (name: string) => string;
  /** PC で開いた人向けの QR コードの横に出す文 */
  qrCaption: string;
  /** QR コードの読み上げ名 */
  qrAlt: (name: string) => string;
  /** story のあるページの見出し。章の一覧、よくある質問、最後のボタンの段、作った人の話 */
  chaptersLabel: (name: string) => string;
  faqTitle: string;
  ctaTitle: (name: string) => string;
  makerTitle: string;
  // data/apps.ts の slug を key にする。アプリを足したら 3 言語とも足さないと型で落ちる
  items: Record<AppSlug, AppMessageItem>;
};

export type HeroVisualContent = {
  label: string;
  title: string;
  browserUrl: string;
  items: string[];
  captions: string[];
  scenes: {
    landing: {
      brand: string;
      nav: string[];
      ctaSmall: string;
      eyebrow: string;
      titleBefore: string;
      titleHighlight: string;
      titleAfter: string;
      description: string;
      primaryCta: string;
      secondaryCta: string;
      stat: string;
      live: string;
      features: string[];
      socialProofNumber: string;
      socialProofText: string;
    };

    admin: {
      logo: string;
      menu: string[];
      userName: string;
      loginStatus: string;
      kpis: HeroKpi[];
      months: string[];
    };

    database: {
      queryTable: string;
      columns: ["id", "name", "email", "status"];
      rows: HeroDatabaseRow[];
    };

    multilingual: {
      langs: HeroLanguageLine[];
      footer: string;
    };
  };
};

// Contact form text
export type ContactFormContent = {
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  /** ご用件。キーは lib/contact-message.ts の CONTACT_TOPICS と同じ */
  topicLabel: string;
  topics: Record<"dev" | "work" | "app" | "other", string>;
  /** 「アプリのサポート」を選んだときに出す、Feedback の窓への案内 */
  appHint: string;
  appHintLink: string;
  messageLabel: string;
  messagePlaceholder: string;
  sending: string;
  submit: string;
  success: string;
  error: string;
  /** 送信ボタン下の安心ひとこと */
  note: string;
  /** 送信完了ポップアップの閉じるボタン */
  close: string;
};

export type ContactContent = {
  eyebrow: string;
  titleA: string;
  titleB: string;
  description: string;

  primaryLabel: string;
  primaryTitle: string;
  primaryDescription: string;

  emailLabel: string;
  copy: string;
  copied: string;
  send: string;
  viewProjects: string;

  socialTitle: string;
  connectVia: string;

  availabilityLabel: string;
  availability: string;

  form: ContactFormContent;
};

export type BlogContent = {
  filterLabel: string;
  browseTitle: string;
  backToAllPosts: string;
  breadcrumbHome: string;
  breadcrumbBlog: string;
  breadcrumbAria: string;
  toc: string;
  tocItemAria: string;
  related: string;
  recommended: string;
  pinnedBadge: string;
  readMore: string;
  allTags: string;
  noPostsTitle: string;
  noPostsDescription: string;
  copyCode: string;
  copiedCode: string;
  copyCodeAria: string;
  untitled: string;
  uncategorized: string;
  noSummary: string;
  noDate: string;
  minRead: (minutes: number) => string;
  notFoundTitle: string;
  categoryLabels: {
    cloud: string;
    frontend: string;
    engineering: string;
    diary: string;
  };
};

export type MetaEntry = {
  title: string;
  description: string;
};

export type Messages = {
  meta: {
    title: string;
    description: string;
    /** サブページ個別のtitle/description（SEO用）。titleはlayoutの"%s | Zaya"テンプレートでブランド名が付く */
    pages: {
      about: MetaEntry;
      projects: MetaEntry;
      services: MetaEntry;
      contact: MetaEntry;
      blog: MetaEntry;
      privacy: MetaEntry;
      feedback: MetaEntry;
    };
  };

  header: {
    subtitle: string;
    logoAria: string;
    menuAria: string;
  };

  nav: {
    label: string;
    href: string;
  }[];

  hero: {
    eyebrow: string;
    title: string;
    highlight: string;
    description: string;
    badges: string[];
    primaryCta: string;
    secondaryCta: string;

    meta: {
      status: string;
      focus: string;
      location: string;
    };

    techLine: string;
    visualHint: string;

    // 実物ショーケース(HeroShowcase)用 — 「選ばれる×楽になる」の2軸に実物を対応させる
    showcase: {
      liveBadge: string;
      open: string;
      laptopLabel: string;
      laptopCaption: string;
      phoneLabel: string;
      phoneCaption: string;
      phoneTimerLabel: string;
      phoneRows: { name: string; value: string }[];
      /** 手書き風の注釈(「さわってみて！」) */
      handNote: string;
      /** 生きているモック: 数秒おきに入る打刻トースト */
      phoneToast: string;
    };


    features: {
      title: string;
      description: string;
    }[];

    visual: {
      label: string;
      title: string;
      items: string[];
      captions: string[];
    };
  };

  /** ホームのBefore/Afterデモセクション —
      servicesの「今/これから」の行を1枚に重ね、仕切りのドラッグで
      悩みがその場で解決後の姿に変身する。行データは services.pillars を再利用 */
  baDemo: {
    eyebrow: string;
    title: string;
    description: string;
    /** 左面のラベル(「今」) */
    now: string;
    /** 右面のラベル(「これから」) */
    future: string;
    /** 仕切りハンドルの誘導コピー */
    hint: string;
  };

  homeOverview: {
    servicesEyebrow: string;
    servicesTitle: string;
    servicesDescription: string;
    servicesLink: string;
    projectsEyebrow: string;
    projectsTitle: string;
    projectsDescription: string;
    projectsLink: string;
    contactEyebrow: string;
    contactTitle: string;
    contactDescription: string;
    contactLink: string;
    messengerLink: string;
  };

  skills: {
    eyebrow: string;
    title: string;
  };

  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    /** 手紙の締めの署名(手書き風表示) */
    signature: string;
    strengthsEyebrow: string;
    strengthsTitle: string;

    strengths: {
      title: string;
      description: string;
    }[];

    /** 相棒紹介カード */
    zaza: {
      name: string;
      role: string;
      description: string;
    };
  };

  apps: AppsContent;
  projects: ProjectsContent;
  blog: BlogContent;
  services: ServicesContent;
  contact: ContactContent;

  footer: {
    title: string;
    subtitle: string;
    copyright: string;
    emailLabel: string;
    /** プライバシーポリシーへのリンクラベル */
    privacy: string;
    /** Feedback 窓へのリンクラベル */
    feedback: string;
  };

  langToggle: {
    en: string;
    ja: string;
    mn: string;
  };

  /** Zazaのセリフ集(吹き出し用) */
  zaza: {
    pillBubble: string;
    formSuccess: string;
  };

  visual: HeroVisualContent;
};
