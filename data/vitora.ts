import type { Article, Product, System } from "./types";

export const complianceDisclaimer =
  "This information is not intended to diagnose, treat, cure or prevent disease. Consult a qualified healthcare professional before use, especially if you are pregnant, nursing, taking medication or managing a health condition.";

export const manufacturer = {
  name: "Earth's Soul Ayurveda Pvt. Ltd.",
  address: "K-322, Site-5, Kasna Industrial Area, Greater Noida, Uttar Pradesh 201310, India",
  licenseNumber: "A-4785/2019",
  shelfLife: "24 months from manufacture",
  claims: [
    "Pure & Potent",
    "Cruelty Free",
    "Gluten Free",
    "Vegan",
    "No artificial colour",
    "Product of India",
    "Ayurvedic Proprietary Medicine"
  ]
};

export const systems: System[] = [
  {
    id: "mens-vitality",
    slug: "mens-vitality",
    number: "01",
    name: "Men's Vitality System",
    formula: "Vitora Ready",
    status: "Available now",
    audience: "Men building a consistent daily vitality routine",
    description:
      "A disciplined daily Ayurvedic vitality formula created to support men's energy, stamina, stress resilience and overall wellness.",
    purpose: "Daily vitality for the life you are building.",
    accent: "ready",
    productHandle: "vitora-ready",
    ritual: {
      name: "The Power Ritual",
      practice: "Kapalabhati breathwork, warm ginger-pepper water, then the formula."
    }
  },
  {
    id: "daily-vitality",
    slug: "daily-vitality",
    number: "02",
    name: "Daily Vitality System",
    formula: "Daily Foundation",
    status: "Coming soon",
    audience: "Unisex daily wellbeing",
    description:
      "An overall-health Ayurvedic formula intended to support the daily foundation of wellbeing, subject to final approved formulation.",
    purpose: "Build the foundation beneath everything else.",
    accent: "foundation",
    ritual: {
      name: "The Clarity Ritual",
      practice: "A brewed Kwatha, taken with full sensory attention rather than on the run."
    }
  },
  {
    id: "womens-vitality",
    slug: "womens-vitality",
    number: "03",
    name: "Women's Vitality System",
    formula: "Metabolic Hormone Rhythm",
    status: "Coming soon",
    audience: "Women's metabolic and hormonal rhythm",
    description:
      "A women's vitality formula direction built around metabolic and hormonal rhythm. Final claims require approved formulation copy.",
    purpose: "Support the rhythm behind everyday wellbeing.",
    accent: "rhythm",
    ritual: {
      name: "The Cycle Ritual",
      practice: "A phase-adaptive practice that changes with where you are in your cycle."
    }
  },
  {
    id: "mineral-vitality",
    slug: "mineral-vitality",
    number: "04",
    name: "Mineral Vitality System",
    formula: "Vitora Shilajit",
    status: "Coming soon",
    audience: "Mineral vitality, purity and provenance",
    description:
      "A future mineral vitality system centred on sourcing, authenticity, testing and traditional Ayurvedic use.",
    purpose: "Ancient mineral vitality, verified for modern life.",
    accent: "mineral",
    ritual: {
      name: "The Grounding Ritual",
      practice: "Barefoot earthing paired with a mineral-rich brew, morning or evening."
    }
  }
];

export const vitoraReady: Product = {
  id: "ready",
  handle: "vitora-ready",
  system: "Men's Vitality System",
  title: "Vitora Ready",
  subtitle:
    "A disciplined daily Ayurvedic vitality formula created to support men's energy, stamina, stress resilience and overall wellness.",
  status: "Available now",
  price: "[FINAL PRICE]",
  currency: "[FINAL CURRENCY]",
  size: "30 capsules",
  routineLength: "30-day routine",
  benefits: [
    "Men's energy",
    "Stamina",
    "Daily vitality",
    "Stress resilience",
    "Overall men's wellness",
    "Everyday confidence"
  ],
  notPromises: [
    "Not an instant performance product",
    "Not a testosterone guarantee",
    "Not a replacement for sleep, nutrition, movement or medical care",
    "Not positioned as a treatment, cure or disease-prevention product"
  ],
  ingredients: [
    {
      commonName: "Ashwagandha",
      botanicalName: "Withania somnifera (root)",
      quantity: "50 mg",
      extractRatio: "Extract; ratio not disclosed on manufacturer spec",
      traditionalUse: "Traditionally used in Ayurveda for resilience and vitality.",
      formulationRole: "Included as part of the men's vitality and stress-resilience direction.",
      evidenceSummary: "[APPROVED EVIDENCE SUMMARY]",
      source: "Manufacturer ingredient specification (Earth's Soul Ayurveda Pvt. Ltd.)",
      status: "verified"
    },
    {
      commonName: "Shilajit",
      botanicalName: "Asphaltum (mineral exudate)",
      quantity: "30 mg",
      extractRatio: "Extract; ratio not disclosed on manufacturer spec",
      traditionalUse: "Traditionally associated with mineral vitality.",
      formulationRole: "Included within the Ready vitality architecture.",
      evidenceSummary: "[APPROVED EVIDENCE SUMMARY]",
      source: "Manufacturer ingredient specification (Earth's Soul Ayurveda Pvt. Ltd.)",
      status: "verified"
    },
    {
      commonName: "Akarkara",
      botanicalName: "Anacyclus pyrethrum (root)",
      quantity: "50 mg",
      extractRatio: "Extract; ratio not disclosed on manufacturer spec",
      traditionalUse: "Traditionally used in Ayurveda in men's vitality formulations.",
      formulationRole: "Included for the men's vitality system direction.",
      evidenceSummary: "[APPROVED EVIDENCE SUMMARY]",
      source: "Manufacturer ingredient specification (Earth's Soul Ayurveda Pvt. Ltd.)",
      status: "verified"
    },
    {
      commonName: "Kaunch Beej",
      botanicalName: "Mucuna prurita (seed)",
      quantity: "50 mg",
      extractRatio: "Extract; ratio not disclosed on manufacturer spec",
      traditionalUse: "Traditionally used in Ayurveda for men's vitality and stamina.",
      formulationRole: "Included for the men's vitality system direction.",
      evidenceSummary: "[APPROVED EVIDENCE SUMMARY]",
      source: "Manufacturer ingredient specification (Earth's Soul Ayurveda Pvt. Ltd.)",
      status: "verified"
    },
    {
      commonName: "Kesar",
      botanicalName: "Crocus sativus (stigma/style)",
      quantity: "20 mg",
      extractRatio: "Whole botanical part; not an extract",
      traditionalUse: "Traditionally used in premium Ayurvedic preparations.",
      formulationRole: "Included for the Ready formula profile.",
      evidenceSummary: "[APPROVED EVIDENCE SUMMARY]",
      source: "Manufacturer ingredient specification (Earth's Soul Ayurveda Pvt. Ltd.)",
      status: "verified"
    },
    {
      commonName: "Safed Musli",
      botanicalName: "Chlorophytum arundinaceum (root)",
      quantity: "75 mg",
      extractRatio: "Extract; ratio not disclosed on manufacturer spec",
      traditionalUse: "Traditionally used in Ayurveda in men's wellness formulations.",
      formulationRole: "Included for the men's vitality system direction.",
      evidenceSummary: "[APPROVED EVIDENCE SUMMARY]",
      source: "Manufacturer ingredient specification (Earth's Soul Ayurveda Pvt. Ltd.)",
      status: "verified"
    },
    {
      commonName: "Laung",
      botanicalName: "Syzygium aromaticum (flower bud)",
      quantity: "30 mg",
      extractRatio: "Extract; ratio not disclosed on manufacturer spec",
      traditionalUse: "Traditionally used in Ayurveda for digestive comfort.",
      formulationRole: "Included for the Ready formula profile.",
      evidenceSummary: "[APPROVED EVIDENCE SUMMARY]",
      source: "Manufacturer ingredient specification (Earth's Soul Ayurveda Pvt. Ltd.)",
      status: "verified"
    },
    {
      commonName: "Pippali",
      botanicalName: "Piper longum (fruit)",
      quantity: "40 mg",
      extractRatio: "Extract; ratio not disclosed on manufacturer spec",
      traditionalUse: "Traditionally used in Ayurveda to support digestion and metabolism.",
      formulationRole: "Included for the Ready formula profile.",
      evidenceSummary: "[APPROVED EVIDENCE SUMMARY]",
      source: "Manufacturer ingredient specification (Earth's Soul Ayurveda Pvt. Ltd.)",
      status: "verified"
    },
    {
      commonName: "Gokhru",
      botanicalName: "Tribulus terrestris (fruit)",
      quantity: "30 mg",
      extractRatio: "Extract; ratio not disclosed on manufacturer spec",
      traditionalUse: "Traditionally used in Ayurveda for men's vitality.",
      formulationRole: "Included for the men's vitality system direction.",
      evidenceSummary: "[APPROVED EVIDENCE SUMMARY]",
      source: "Manufacturer ingredient specification (Earth's Soul Ayurveda Pvt. Ltd.)",
      status: "verified"
    },
    {
      commonName: "Garlic",
      botanicalName: "Allium sativum (bulb)",
      quantity: "15 mg",
      extractRatio: "Extract; ratio not disclosed on manufacturer spec",
      traditionalUse: "Traditionally used in Ayurveda for general wellness.",
      formulationRole: "Included for the Ready formula profile.",
      evidenceSummary: "[APPROVED EVIDENCE SUMMARY]",
      source: "Manufacturer ingredient specification (Earth's Soul Ayurveda Pvt. Ltd.)",
      status: "verified"
    },
    {
      commonName: "Jaiphal",
      botanicalName: "Myristica fragrans (seed)",
      quantity: "15 mg",
      extractRatio: "Extract; ratio not disclosed on manufacturer spec",
      traditionalUse: "Traditionally used in Ayurveda in small quantities for digestive support.",
      formulationRole: "Included for the Ready formula profile.",
      evidenceSummary: "[APPROVED EVIDENCE SUMMARY]",
      source: "Manufacturer ingredient specification (Earth's Soul Ayurveda Pvt. Ltd.)",
      status: "verified"
    },
    {
      commonName: "Vidhara Khand",
      botanicalName: "Pueraria tuberosa (root)",
      quantity: "20 mg",
      extractRatio: "Extract; ratio not disclosed on manufacturer spec",
      traditionalUse: "Traditionally used in Ayurveda as a rejuvenative tonic.",
      formulationRole: "Included for the Ready formula profile.",
      evidenceSummary: "[APPROVED EVIDENCE SUMMARY]",
      source: "Manufacturer ingredient specification (Earth's Soul Ayurveda Pvt. Ltd.)",
      status: "verified"
    },
    {
      commonName: "Swarn Bhasma",
      botanicalName: "Swarn (gold) bhasma",
      quantity: "0.10 mg",
      extractRatio: "Traditional Ayurvedic bhasma preparation",
      traditionalUse: "Traditional Ayurvedic material used in small quantities in proprietary formulations.",
      formulationRole: "Listed on approved manufacturer artwork.",
      evidenceSummary: "[APPROVED EVIDENCE SUMMARY]",
      source: "Manufacturer ingredient specification (Earth's Soul Ayurveda Pvt. Ltd.)",
      status: "verified"
    }
  ],
  directions:
    "Take 1–2 capsules a day with water, or as directed by your physician.",
  warnings:
    "If allergic or under any medication, consult your doctor or physician before using this product. Discontinue use if any irritation or allergic reaction occurs. Store in a cool, dry place; do not refrigerate; keep away from children; do not use if the seal is broken. Consult a qualified healthcare professional before use, especially if you are pregnant, nursing, taking medication or managing a health condition.",
  certifications: [
    {
      name: "GMP Certified",
      issuer: "Manufacturing facility certification",
      document: "Manufacturer specification sheet (Earth's Soul Ayurveda Pvt. Ltd.)",
      verified: true,
      date: ""
    },
    {
      name: "ISO Certified",
      issuer: "Manufacturing facility certification",
      document: "Manufacturer specification sheet (Earth's Soul Ayurveda Pvt. Ltd.)",
      verified: true,
      date: ""
    },
    {
      name: "AYUSH Approved",
      issuer: "Ministry of AYUSH, Government of India",
      document: "Manufacturer specification sheet (Earth's Soul Ayurveda Pvt. Ltd.)",
      verified: true,
      date: ""
    }
  ],
  gallery: [
    "Ready hero product treatment",
    "Ingredient flatlay placeholder",
    "Daily ritual placeholder"
  ],
  subscriptionOptions: [
    {
      id: "one-time",
      label: "One-time purchase",
      cadence: "No renewal",
      summary: "Purchase once. No subscription.",
      value: "one-time",
      verified: true
    },
    {
      id: "monthly",
      label: "Monthly subscription",
      cadence: "[FINAL BILLING FREQUENCY]",
      summary: "Renewal, saving and cancellation terms require Shopify/subscription setup.",
      value: "subscription",
      verified: false
    },
    {
      id: "three-month",
      label: "Three-month routine",
      cadence: "[FINAL DELIVERY STRUCTURE]",
      summary: "Multi-month quantity and pricing require verified commerce data.",
      value: "bundle",
      verified: false
    }
  ],
  seo: {
    title: "Vitora Ready",
    description:
      "Vitora Ready is a disciplined daily Ayurvedic vitality formula for men's energy, stamina, stress resilience and overall wellness."
  }
};

export const articles: Article[] = [
  {
    title: "What daily vitality really means",
    slug: "what-daily-vitality-means",
    excerpt:
      "Vitality is not one spike of energy. It is the repeatable system behind a day that holds.",
    category: "Vitality",
    author: "Vitora Editorial",
    publishedAt: "2026-07-14",
    readingTime: "4 min"
  },
  {
    title: "Ayurveda in modern life",
    slug: "ayurveda-in-modern-life",
    excerpt:
      "A clear, contemporary way to understand ancient ingredient intelligence without mysticism.",
    category: "Ayurveda + Science",
    author: "Vitora Editorial",
    publishedAt: "2026-07-14",
    readingTime: "5 min"
  },
  {
    title: "Why consistency matters more than stimulation",
    slug: "consistency-over-stimulation",
    excerpt:
      "The best routine is not the loudest one. It is the one you can repeat with discipline.",
    category: "Routine",
    author: "Vitora Editorial",
    publishedAt: "2026-07-14",
    readingTime: "3 min"
  }
];
