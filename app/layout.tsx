import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CartProvider } from "@/components/cart-context";
import { CartDrawer } from "@/components/cart-drawer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: {
    default: "Vitora - Modern Ayurvedic Vitality Systems",
    template: "%s - Vitora"
  },
  description:
    "Vitora creates modern vitality systems through Ayurvedic intelligence, responsible formulation and scientific transparency.",
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: "Vitora - Modern Ayurvedic Vitality Systems",
    description:
      "Modern vitality systems shaped by Ayurvedic intelligence and scientific discipline.",
    siteName: "Vitora",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Vitora",
    url: siteUrl,
    slogan: "A system for vitality",
    description:
      "Modern vitality systems shaped by Ayurvedic intelligence and scientific discipline."
  };

  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <CartProvider>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
