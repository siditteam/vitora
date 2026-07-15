import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const routes = [
  "",
  "/shop",
  "/systems",
  "/products/vitora-ready",
  "/products/daily-core",
  "/systems/womens-vitality",
  "/systems/mineral-vitality",
  "/our-standard",
  "/ayurveda-science",
  "/research-notes",
  "/about",
  "/journal",
  "/vitality-assessment",
  "/contact",
  "/faq",
  "/legal/privacy",
  "/legal/terms",
  "/legal/shipping",
  "/legal/returns",
  "/legal/disclaimer"
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date("2026-07-16")
  }));
}
