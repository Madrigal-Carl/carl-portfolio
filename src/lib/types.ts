export type ImageAsset = {
  src: string;
  width: number;
  height: number;
};

export type ProjectTag = "web" | "mobile";

export type TitledText = {
  title: string;
  description: string;
};

export type Stat = {
  value: string;
  label: string;
};

export type TourScreen = {
  name: string;
  /** Leave out until you have a screenshot; the carousel shows a placeholder slot. */
  image?: ImageAsset;
};

export type Project = {
  /** Used in the URL: /projects/[slug] */
  slug: string;
  name: string;
  /** Short label shown on cards, e.g. "Agricultural resource management". */
  category: string;
  /** Eyebrow above the case study title, e.g. "AgTech". */
  eyebrow: string;
  tags: ProjectTag[];
  /** One-line overview used on the All projects page. */
  summary: string;
  /** Shown on the home page "Selected projects" section when set (1 = first). */
  featured?: {
    order: number;
    description: string;
    stack: string[];
  };
  lead: string;
  meta: {
    role: string;
    timeline: string;
    platform: string;
  };
  /** When set, the page shows "Live site"; otherwise "Demo on request". */
  liveUrl?: string;
  /** Public GitHub repos, shown as "Source code" links. Leave out for private client code. */
  repos?: string[];
  stack: string[];
  theme: {
    /** Dark colour: mockup panel, product tour, footer, floating button. */
    brand: string;
    /** Section labels, tags, bullets and stat numbers. */
    accent: string;
    /** Pale background: problem cards, solution section, chips, stat cards. */
    tint: string;
  };
  mockup?: {
    desktop?: ImageAsset;
    mobile?: ImageAsset;
  };
  problem: {
    title: string;
    intro: string;
    items: TitledText[];
  };
  solution: {
    title: string;
    intro: string;
    /** Each item answers the problem with the same position. */
    items: TitledText[];
    features: string[];
  };
  result: {
    title: string;
    summary: string;
    stats: Stat[];
  };
  tour: {
    title: string;
    screens: TourScreen[];
  };
};
