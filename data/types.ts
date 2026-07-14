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
  status: "Available now" | "Coming soon" | "Confirmed";
  audience: string;
  description: string;
  purpose: string;
  accent: string;
  productHandle?: string;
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

export type Article = {
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  author: string;
  publishedAt: string;
  readingTime: string;
};
