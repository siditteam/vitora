import { z } from "zod";
import { dailyCore, vitoraReady } from "@/data/vitora";

const envSchema = z.object({
  SHOPIFY_STORE_DOMAIN: z.string().optional(),
  SHOPIFY_STOREFRONT_ACCESS_TOKEN: z.string().optional()
});

export type CommerceProduct = {
  handle: string;
  title: string;
  price: string;
  currency: string;
  availableForSale: boolean;
  source: "mock" | "shopify";
};

export interface CommerceAdapter {
  getProduct(handle: string): Promise<CommerceProduct | null>;
}

class MockCommerceAdapter implements CommerceAdapter {
  async getProduct(handle: string): Promise<CommerceProduct | null> {
    const product = [vitoraReady, dailyCore].find((entry) => entry.handle === handle);
    if (!product) return null;
    return {
      handle,
      title: product.title,
      price: product.price,
      currency: product.currency,
      availableForSale: true,
      source: "mock"
    };
  }
}

class ShopifyCommerceAdapter implements CommerceAdapter {
  constructor(
    private readonly domain: string,
    private readonly token: string
  ) {}

  async getProduct(handle: string): Promise<CommerceProduct | null> {
    const response = await fetch(`https://${this.domain}/api/2025-01/graphql.json`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": this.token
      },
      body: JSON.stringify({
        query: `query Product($handle: String!) {
          product(handle: $handle) {
            title
            handle
            availableForSale
            priceRange {
              minVariantPrice { amount currencyCode }
            }
          }
        }`,
        variables: { handle }
      }),
      next: { revalidate: 300 }
    });

    if (!response.ok) return null;
    const json = (await response.json()) as {
      data?: {
        product?: {
          title: string;
          handle: string;
          availableForSale: boolean;
          priceRange: { minVariantPrice: { amount: string; currencyCode: string } };
        };
      };
    };
    const product = json.data?.product;
    if (!product) return null;
    return {
      handle: product.handle,
      title: product.title,
      price: product.priceRange.minVariantPrice.amount,
      currency: product.priceRange.minVariantPrice.currencyCode,
      availableForSale: product.availableForSale,
      source: "shopify"
    };
  }
}

export function getCommerceAdapter(): CommerceAdapter {
  const env = envSchema.parse(process.env);
  if (env.SHOPIFY_STORE_DOMAIN && env.SHOPIFY_STOREFRONT_ACCESS_TOKEN) {
    return new ShopifyCommerceAdapter(
      env.SHOPIFY_STORE_DOMAIN,
      env.SHOPIFY_STOREFRONT_ACCESS_TOKEN
    );
  }
  return new MockCommerceAdapter();
}
