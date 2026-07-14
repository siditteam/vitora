import type { MetadataRoute } from "next";

const routes = [
  "",
  "/shop",
  "/systems",
  "/products/vitora-ready",
  "/systems/daily-vitality",
  "/systems/womens-vitality",
  "/systems/mineral-vitality",
  "/our-standard",
  "/ayurveda-science",
  "/about",
  "/journal",
  "/vitality-assessment",
  "/contact",
  "/faq",
  "/legal/privacy",
  "/legal/terms",
  "/legal/shipping",
  "/legal/returns",
  "/legal/disclaimer",
  "/account",
  "/cart"
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `https://vitora.example${route}`,
    lastModified: new Date("2026-07-14")
  }));
}
