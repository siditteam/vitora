import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ShopShowcase } from "@/components/shop-showcase";
import { Parallax } from "@/components/motion";
import { heroProducts } from "@/data/vitora";

export const metadata: Metadata = {
  title: "Shop",
  description: "Shop Vitora Ready and Daily Core, two available 30-day Ayurvedic vitality systems."
};

export default function ShopPage() {
  return (
    <>
      <section className="section">
        <div className="shell">
          <ShopShowcase products={heroProducts} />
        </div>
      </section>

      <section className="section dark shop-lineage" aria-labelledby="ingredient-lineage-title">
        <div className="shell">
          <div className="lineage-header">
            <p className="eyebrow">Ingredient lineage</p>
            <h2 className="section-title" id="ingredient-lineage-title">
              Older than the bottle.
            </h2>
            <p className="subhead">
              Two materials shared across Vitora Ready and Daily Core carry long
              histories in Indian traditions. Their lineage deserves context—not myth.
            </p>
          </div>

          <div className="lineage-grid">
            <article className="lineage-chapter lineage-shilajit">
              <div className="lineage-orbit" aria-hidden />
              <div className="lineage-object lineage-object-shilajit">
                <Parallax speed={0.14}>
                  <Image
                    src="/images/elements/shilajit-heritage.png"
                    alt="A natural piece of Shilajit mineral substance"
                    width={2048}
                    height={2048}
                    sizes="(max-width: 860px) 92vw, 48vw"
                  />
                </Parallax>
              </div>
              <div className="lineage-copy">
                <p className="mono">01 / Mountain material</p>
                <h3>Shilajit</h3>
                <p>
                  A naturally occurring, multi-component mineral substance associated
                  with mountainous regions and a long history in Ayurveda and Siddha.
                  Traditional literature places it within the rasayana tradition.
                </p>
                <p className="lineage-caution">
                  Historical use is cultural context—not proof of a modern clinical effect.
                </p>
                <div className="lineage-facts">
                  <span>Ready · 30 mg</span>
                  <span>Daily Core · 100 mg</span>
                </div>
              </div>
            </article>

            <article className="lineage-chapter lineage-musali">
              <div className="lineage-orbit" aria-hidden />
              <div className="lineage-object lineage-object-musali">
                <Parallax speed={-0.1}>
                  <Image
                    src="/images/elements/safed-musali-heritage.png"
                    alt="A bundle of dried Safed Musali tuberous roots"
                    width={2048}
                    height={2048}
                    sizes="(max-width: 860px) 96vw, 48vw"
                  />
                </Parallax>
              </div>
              <div className="lineage-copy">
                <p className="mono">02 / Tuberous root</p>
                <h3>Safed Musali</h3>
                <p>
                  Safed Musali is a traditional and trade name that has referred to
                  more than one botanical source. Vitora keeps that distinction visible:
                  Ready lists <em>Chlorophytum arundinaceum</em>; Daily Core lists
                  <em> Chlorophytum borivilianum</em>.
                </p>
                <p className="lineage-caution">
                  The identity on the product specification matters more than a familiar name.
                </p>
                <div className="lineage-facts">
                  <span>Ready · 75 mg</span>
                  <span>Daily Core · 75 mg</span>
                </div>
              </div>
            </article>
          </div>

          <p className="lineage-source-note">
            Historical context: {" "}
            <a href="https://pubmed.ncbi.nlm.nih.gov/21530631/" target="_blank" rel="noreferrer">
              Shilajit in traditional Indian medicine
            </a>
            {" · "}
            <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3331025/" target="_blank" rel="noreferrer">
              ethnography of Safed Musali in India
            </a>
          </p>
        </div>
      </section>

      <section
        className="section daily-core-tale"
        id="daily-core-story"
        aria-labelledby="daily-core-tale-title"
      >
        <div className="shell grid-2 daily-core-tale-layout">
          <div className="daily-core-tale-visual">
            <span className="daily-core-tale-orbit" aria-hidden />
            <div className="daily-core-tale-bottle">
              <Image
                src="/product/daily-core-bottle.png"
                alt="Vitora Daily Core bottle"
                width={1600}
                height={1600}
                sizes="(max-width: 860px) 90vw, 48vw"
              />
            </div>
            <div className="daily-core-tale-kesar">
              <Parallax speed={0.18}>
                <Image
                  src="/images/elements/kesar.webp"
                  alt="Kesar saffron threads"
                  width={240}
                  height={217}
                />
              </Parallax>
            </div>
            <div className="daily-core-tale-root">
              <Parallax speed={-0.12}>
                <Image
                  src="/images/elements/ashwagandha.webp"
                  alt="Ashwagandha root"
                  width={280}
                  height={221}
                />
              </Parallax>
            </div>
            <p className="daily-core-tale-code mono">Daily Core / Eight ingredients</p>
          </div>

          <div className="daily-core-tale-copy">
            <p className="eyebrow">A Daily Core ingredient tale</p>
            <h2 className="section-title" id="daily-core-tale-title">
              A small measure of saffron. A larger story of balance.
            </h2>
            <p className="copy">
              Daily Core brings eight named ingredients into one measured routine.
              Every botanical part and per-capsule quantity remains visible.
            </p>

            <article className="daily-core-featured-tale">
              <div className="daily-core-tale-heading">
                <p className="mono">Kesar · Crocus sativus</p>
                <span>15 mg</span>
              </div>
              <h3>Three threads from a flower.</h3>
              <p>
                Saffron is the dried stigma and style of <em>Crocus sativus</em>—a
                delicate material with a long place across Ayurvedic, Persian, Unani
                and Chinese traditions. In Daily Core, Kesar is stated precisely at
                15 mg per capsule.
              </p>
            </article>

            <div className="daily-core-supporting-tales">
              <article>
                <div className="daily-core-tale-heading">
                  <p className="mono">Ashwagandha · Root extract</p>
                  <span>125 mg</span>
                </div>
                <h3>A rasayana lineage.</h3>
                <p>
                  <em>Withania somnifera</em> has a longstanding place in Ayurveda’s
                  rasayana tradition. Here it forms part of Daily Core’s everyday
                  vitality and resilience direction.
                </p>
              </article>
              <article>
                <div className="daily-core-tale-heading">
                  <p className="mono">Kaunch Beej · Seed extract</p>
                  <span>50 mg</span>
                </div>
                <h3>A named seed, clearly stated.</h3>
                <p>
                  Daily Core identifies Kaunch Beej as <em>Mucuna pruriens</em> seed
                  extract—preserving the botanical identity behind the familiar name.
                </p>
              </article>
            </div>

            <div className="daily-core-formula-thread" aria-label="Additional Daily Core ingredients">
              {["Safed Musali · 75 mg", "Shilajit · 100 mg", "Gokhru · 50 mg", "Pippali · 5 mg", "Laung · 5 mg"].map((ingredient) => (
                <span key={ingredient}>{ingredient}</span>
              ))}
            </div>

            <p className="daily-core-tradition-note">
              Traditional history provides context; it does not replace product evidence
              or professional medical advice.
            </p>
            <Link className="btn btn-dark" href="/products/daily-core">
              Explore Daily Core
            </Link>
          </div>
        </div>

        <div className="shell daily-core-source-note">
          <p className="mono">Carried through time</p>
          <p>
            Kesar has travelled through Ayurvedic, Persian, Unani and Chinese traditions,
            while Ashwagandha has long belonged to Ayurveda’s rasayana practice—the art of
            supporting resilience through considered daily ritual. Daily Core brings that
            inherited intelligence into a clearly measured modern system.
          </p>
        </div>
      </section>
    </>
  );
}
