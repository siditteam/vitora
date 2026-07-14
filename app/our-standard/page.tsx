import type { Metadata } from "next";
import Image from "next/image";
import { Parallax, Reveal, SplitWords } from "@/components/motion";
import { QualityGrid } from "@/components/ui";

export const metadata: Metadata = {
  title: "Our Standard",
  description: "Vitora's quality, sourcing, manufacturing and testing standard."
};

const tickerItems = [
  "ISO Certified",
  "GMP Facility",
  "AYUSH Approved",
  "Verified Botanical Identities",
  "Manufacturer Specification On File",
  "No Exaggerated Claims"
];

export default function OurStandardPage() {
  return (
    <>
      <section className="section">
        <div className="shell">
          <div className="section-intro">
            <Reveal effect="fade">
              <p className="eyebrow">Our Standard</p>
            </Reveal>
            <Reveal effect="mask" delay={80}>
              <h1 className="section-title">
                <SplitWords text="Trust should be verified, not decorated." />
              </h1>
            </Reveal>
            <Reveal effect="up" delay={250}>
              <p className="copy">
                Vitora&apos;s quality system is structured for ingredient
                transparency, responsible sourcing, testing, batch traceability
                and market-appropriate disclosures.
              </p>
            </Reveal>
          </div>
          <Reveal effect="none">
            <QualityGrid className="stagger" />
          </Reveal>
          <Reveal effect="fade" delay={200}>
            <div className="ticker mono" style={{ marginTop: "clamp(40px, 5vw, 64px)" }} aria-hidden>
              <div className="ticker-track">
                {[0, 1].map((copy) => (
                  <span key={copy}>
                    {tickerItems.map((item) => (
                      <span key={item}>
                        {item} <i>·</i>
                      </span>
                    ))}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        className="section dark"
        style={{ position: "relative", overflow: "hidden" }}
      >
        <div
          className="float-el"
          style={{ right: "-2%", bottom: "-12%", width: "clamp(100px, 10vw, 160px)", opacity: 0.85 }}
        >
          <Parallax speed={-0.25}>
            <Image
              src="/images/elements/shilajit.webp"
              alt=""
              width={280}
              height={348}
              className="drift-slow"
              aria-hidden
            />
          </Parallax>
        </div>
        <div
          className="float-el"
          style={{ left: "2%", top: "10%", width: "clamp(80px, 9vw, 140px)", opacity: 0.8 }}
        >
          <Parallax speed={0.3}>
            <Image
              src="/images/elements/kesar.webp"
              alt=""
              width={220}
              height={203}
              className="drift"
              aria-hidden
            />
          </Parallax>
        </div>
        <div className="shell grid-2">
          <Reveal effect="mask">
            <h2 className="section-title">
              <SplitWords text="What stays unpublished until verified." />
            </h2>
          </Reveal>
          <Reveal effect="up" delay={200}>
            <p className="subhead">
              Ingredient quantities, botanical identities, manufacturing
              standard, country of manufacture and label directions are now
              sourced from the manufacturer&apos;s verified packing
              specification. Independent lab testing results, batch
              traceability and final pricing remain unpublished until those
              documents are supplied.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
