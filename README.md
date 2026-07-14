# Vitora

Premium vitality systems website built with Next.js App Router, TypeScript and a Shopify-ready commerce abstraction.

## Setup

```bash
npm install
npm run dev
```

## Checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Content Editing

- Brand source of truth: `docs/vitora-master-brief.md`
- Systems, product, ingredients, compliance copy and articles: `data/vitora.ts`
- Content types: `data/types.ts`
- Commerce adapter: `lib/commerce.ts`

Unverified product facts are intentionally stored as bracketed placeholders such as `[FINAL PRICE]` and `[VERIFIED DOSAGE]`. Do not replace them with polished consumer claims until source documentation is supplied.

## Shopify

The site runs with mock commerce data by default. To enable Shopify Storefront API reads, add:

```bash
SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
SHOPIFY_STOREFRONT_ACCESS_TOKEN=your-token
```

Checkout handoff still requires verified product variants, subscription setup, shipping/tax policy and payment configuration.
