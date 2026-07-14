import type { Metadata } from "next";
import Image from "next/image";
import { Accordion } from "@/components/accordion";
import { PurchasePanel } from "@/components/purchase-panel";
import { IngredientTable, ProductVisual, QualityGrid, SectionIntro } from "@/components/ui";
import { complianceDisclaimer, vitoraReady } from "@/data/vitora";
import { getCommerceAdapter } from "@/lib/commerce";

export const metadata: Metadata = {
  title: vitoraReady.seo.title,
  description: vitoraReady.seo.description
};

export default async function VitoraReadyPage() {
  const commerce = await getCommerceAdapter().getProduct(vitoraReady.handle);
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: vitoraReady.title,
    description: vitoraReady.seo.description,
    brand: {
      "@type": "Brand",
      name: "Vitora"
    },
    category: "Dietary supplement",
    additionalProperty: [
      { "@type": "PropertyValue", name: "Size", value: vitoraReady.size },
      {
        "@type": "PropertyValue",
        name: "Routine length",
        value: vitoraReady.routineLength
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <section className="shell product-layout">
        <div className="gallery-stack">
          <ProductVisual />
          <div className="grid-3">
            <div className="card gallery-thumb">
              <Image
                src="/product/vitora-ready-hero-studio-v2.png"
                alt="Vitora Ready bottle — 30 capsules, 30-day routine"
                fill
                sizes="(max-width: 860px) 100vw, 33vw"
                style={{ objectFit: "cover" }}
              />
            </div>
            <div className="card">Daily ritual placeholder</div>
            <div className="card gallery-thumb wide">
              <Image
                src="/brand/vitora-label-flat.png"
                alt="Vitora Ready full label artwork"
                fill
                sizes="(max-width: 860px) 100vw, 33vw"
                style={{ objectFit: "contain" }}
              />
            </div>
          </div>
        </div>
        <PurchasePanel product={vitoraReady} />
      </section>

      <section className="section stone">
        <div className="shell grid-2">
          <div>
            <p className="eyebrow">Commerce data</p>
            <h2 className="section-title">Runs without Shopify credentials.</h2>
          </div>
          <div className="placeholder-note copy">
            Current commerce source: {commerce?.source ?? "mock unavailable"}. Price,
            currency, variant IDs, subscription terms, shipping, tax and checkout handoff
            still require verified Shopify setup.
          </div>
        </div>
      </section>

      <section className="section" id="formula">
        <div className="shell">
          <SectionIntro
            eyebrow="Formula"
            title="Understand what you take and why it is there."
            copy="Ingredient names, botanical identities and per-capsule quantities below are drawn directly from the manufacturer's verified packing specification. Extract ratios and clinical evidence summaries remain pending final regulatory copy."
          />
          <IngredientTable product={vitoraReady} />
        </div>
      </section>

      <section className="section dark">
        <div className="shell">
          <SectionIntro
            eyebrow="Standard"
            title="Verification before decoration."
            copy="The product page keeps manufacturing, testing and certification modules editable and visibly unverified until documents are available."
            dark
          />
          <QualityGrid />
        </div>
      </section>

      <section className="section">
        <div className="shell grid-2">
          <div>
            <p className="eyebrow">Responsible promise</p>
            <h2 className="section-title">What Ready does not promise.</h2>
          </div>
          <ul className="copy">
            {vitoraReady.notPromises.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section stone">
        <div className="shell">
          <SectionIntro eyebrow="Product questions" title="Before purchase." />
          <Accordion
            items={[
              {
                title: "What is Vitora Ready?",
                content: <p className="copy">{vitoraReady.subtitle}</p>
              },
              {
                title: "Who is it designed for?",
                content: (
                  <p className="copy">
                    Men seeking a consistent daily vitality routine. It is not presented
                    as a medical or sexual-performance treatment.
                  </p>
                )
              },
              {
                title: "How do I use it?",
                content: <p className="copy">{vitoraReady.directions}</p>
              },
              {
                title: "What warnings apply?",
                content: <p className="copy">{vitoraReady.warnings}</p>
              },
              {
                title: "What happens after purchase?",
                content: (
                  <p className="copy">
                    Fulfilment emails, subscription management and checkout policies require
                    final Shopify, payment and logistics configuration.
                  </p>
                )
              }
            ]}
          />
          <p className="placeholder-note copy">{complianceDisclaimer}</p>
        </div>
      </section>
    </>
  );
}
