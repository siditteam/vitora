export type VerificationStatus = "verified" | "placeholder" | "coming-soon";

export type Ingredient = {
  commonName: string;
  botanicalName?: string;
  quantity: string;
  extractRatio: string;
  traditionalUse: string;
  formulationRole: string;
  evidenceSummary: string;
  source: string;
  status: VerificationStatus;
};

export type Certification = {
  name: string;
  issuer: string;
  document: string;
  verified: boolean;
  date: string;
};

export type Ritual = {
  name: string;
  practice: string;
};

export type System = {
  id: string;
  slug: string;
  number: string;
  name: string;
  formula: string;
  status: "Available now" | "Coming soon";
  audience: string;
  description: string;
  purpose: string;
  accent: string;
  productHandle?: string;
  productImage?: string;
  productImageAlt?: string;
  ritual?: Ritual;
};

export type PurchaseOption = {
  id: string;
  label: string;
  cadence: string;
  summary: string;
  value: string;
  verified: boolean;
};

export type Product = {
  id: string;
  handle: string;
  system: string;
  title: string;
  subtitle: string;
  status: "Available now" | "Coming soon";
  price: string;
  currency: string;
  size: string;
  routineLength: string;
  benefits: string[];
  notPromises: string[];
  ingredients: Ingredient[];
  directions: string;
  warnings: string;
  certifications: Certification[];
  gallery: string[];
  subscriptionOptions: PurchaseOption[];
  seo: {
    title: string;
    description: string;
  };
};

export type HeroProduct = {
  id: string;
  handle: string;
  name: string;
  eyebrow: string;
  headlineLines: string[];
  sub: string;
  description: string;
  benefits: string[];
  routineFacts: string[];
  ingredientsLine: string;
  ctaPrimary: { label: string; href: string };
  ctaSecondary: { label: string; href: string };
  formulaHref: string;
  proofBadge: string;
  proofText: string;
  sideLabel: string;
  bottleImage: string;
  bottleAlt: string;
  bottleWidth: number;
  bottleHeight: number;
  /**
   * Compensates for cutouts that have real headroom/footroom baked into the
   * canvas (unlike a tight bleed-to-edge crop). Computed as:
   * (reference bottle's bbox-height / bbox-width) / (this bottle's bbox-height / bbox-width)
   * so every product's bottle renders at the same physical size at a given
   * container width. 1 = no correction needed (tight crop, like Ready's).
   */
  bottleScale: number;
};

export type Article = {
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  author: string;
  publishedAt: string;
  readingTime: string;
};
