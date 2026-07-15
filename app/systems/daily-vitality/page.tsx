import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AddToBagButton } from "@/components/add-to-bag-button";
import { Accordion } from "@/components/accordion";
import { IngredientTable, SectionIntro } from "@/components/ui";
import { complianceDisclaimer, dailyCore } from "@/data/vitora";

export const metadata: Metadata = {
  title: dailyCore.seo.title,
  description: dailyCore.seo.description,
  alternates: { canonical: "/products/daily-core" }
};

export default function DailyVitalityPage() {
  return (
    <>
      <section className="section daily-core-hero">
        <div className="shell grid-2">
          <div>
            <div className="daily-core-bottle">
              <div className="daily-core-glow" aria-hidden />
              <Image
                src="/product/daily-core-bottle.png"
                alt="Vitora Daily Core bottle — 30 Ayurvedic capsules"
                width={1600}
                height={1600}
                sizes="(max-width: 860px) 100vw, 52vw"
                priority
              />
            </div>
          </div>
          <div className="daily-core-copy">
            <div>
              <div className="daily-core-status">
                <p className="eyebrow">{dailyCore.system}</p>
                <span className="badge">{dailyCore.status}</span>
              </div>
            </div>
            <div>
              <h1 className="display">Daily Core.</h1>
            </div>
            <div>
              <p className="subhead">Steady energy. Calm strength. Everyday resilience.</p>
            </div>
            <div>
              <p className="copy">{dailyCore.subtitle}</p>
            </div>
            <div>
              <div className="purchase-meta">
                <span>{dailyCore.size}</span>
                <span>{dailyCore.routineLength}</span>
                <span>Unisex</span>
              </div>
              <div className="button-row">
                <AddToBagButton productTitle={dailyCore.title} />
                <Link className="btn btn-secondary" href="#daily-core-formula">
                  Explore the formula
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section stone" id="daily-core-formula">
        <div className="shell">
          <SectionIntro
            eyebrow="Daily Core formula"
            title="Eight ingredients. Clearly stated."
            copy="Ingredient identities and per-capsule quantities are presented directly from the Daily Core packing specification dated 12 May 2026."
          />
          <IngredientTable product={dailyCore} />
        </div>
      </section>

      <section className="section daily-core-label-section">
        <div className="shell grid-2">
          <div>
            <p className="eyebrow">Pack information</p>
            <h2 className="section-title">What the label says.</h2>
            <p className="copy">
              One capsule daily with water after meals, or as directed by a physician.
              Store in a cool, dry place and keep away from children.
            </p>
          </div>
          <div className="daily-core-label">
            <Image
              src="/product/daily-core-label.jpg"
              alt="Daily Core full product label artwork"
              width={1800}
              height={567}
              sizes="(max-width: 860px) 100vw, 55vw"
            />
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="shell grid-2">
          <div>
            <p className="eyebrow">Responsible promise</p>
            <h2 className="section-title">A system, not a shortcut.</h2>
          </div>
          <ul className="copy daily-core-promises">
            {dailyCore.notPromises.map((item) => (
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
                title: "What is Daily Core?",
                content: <p className="copy">{dailyCore.subtitle}</p>
              },
              {
                title: "Who is it designed for?",
                content: (
                  <p className="copy">
                    Daily Core is presented as a unisex formula for adults building a
                    consistent everyday wellbeing routine.
                  </p>
                )
              },
              {
                title: "How do I use it?",
                content: <p className="copy">{dailyCore.directions}</p>
              },
              {
                title: "What warnings apply?",
                content: <p className="copy">{dailyCore.warnings}</p>
              }
            ]}
          />
          <p className="placeholder-note copy">{complianceDisclaimer}</p>
        </div>
      </section>

      <section className="section dark">
        <div className="shell grid-2">
          <div>
            <p className="eyebrow">The Vitora system</p>
            <h2 className="section-title">Choose the routine that fits.</h2>
          </div>
          <div>
            <p className="copy">
              Daily Core supports unisex everyday vitality. Vitora Ready is built for
              men&apos;s energy, stamina and daily wellness.
            </p>
            <div className="button-row">
              <AddToBagButton productTitle={dailyCore.title} />
              <Link className="btn btn-secondary" href="/products/vitora-ready">
                Compare Vitora Ready
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
