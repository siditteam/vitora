import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Parallax, Reveal, SplitWords } from "@/components/motion";

export const metadata: Metadata = {
  title: "Ayurveda + Science",
  description:
    "Vitora's formulation philosophy combines Ayurvedic intelligence and scientific discipline."
};

const ingredients = [
  {
    name: "Ashwagandha",
    latin: "Withania somnifera",
    image: "/images/elements/ashwagandha.webp",
    copy: "A root used for centuries as a rasayana. Today, one of the most clinically studied adaptogens for stress and vitality."
  },
  {
    name: "Shilajit",
    latin: "Purified mineral resin",
    image: "/images/elements/shilajit.webp",
    copy: "Himalayan resin rich in fulvic acid. Traditional texts call it a carrier; modern research examines its role in energy metabolism."
  },
  {
    name: "Safed Musali",
    latin: "Chlorophytum borivilianum",
    image: "/images/elements/safed-musali.webp",
    copy: "A tuber prized in classical formulations for strength and stamina — now studied for its saponin content."
  },
  {
    name: "Kesar",
    latin: "Crocus sativus",
    image: "/images/elements/kesar.webp",
    copy: "Saffron stigma, gram for gram among the most precious botanicals. Studied for mood, and used sparingly, deliberately."
  }
];

const steps = [
  {
    title: "Understand",
    copy: "Every formulation starts in the classical texts — what was used, for whom, and why. Tradition is treated as a hypothesis worth taking seriously, not a slogan."
  },
  {
    title: "Formulate",
    copy: "Ingredients are combined the way the texts intended — as systems, not isolated actives. Dosages follow both traditional ratios and modern safety data."
  },
  {
    title: "Verify",
    copy: "Each batch is tested for identity, purity and heavy metals. If the evidence for a claim is weak, the claim is removed — not the other way around."
  },
  {
    title: "Practise",
    copy: "A capsule is not a shortcut. It works inside a routine — sleep, food, movement. Vitora is designed to be practised, daily, like anything that matters."
  }
];

export default function AyurvedaSciencePage() {
  return (
    <>
      {/* Hero */}
      <section className="section science-hero">
        <Parallax speed={0.3} className="hero-capsule">
          <Image
            src="/images/elements/capsule-single.webp"
            alt=""
            width={300}
            height={300}
            className="drift-slow"
            aria-hidden
          />
        </Parallax>
        <div className="shell grid-2">
          <div>
            <Reveal effect="fade">
              <p className="eyebrow">Ayurveda + Science</p>
            </Reveal>
            <Reveal effect="mask" delay={100}>
              <h1 className="section-title">
                <SplitWords text="Ancient intelligence, modern discipline." />
              </h1>
            </Reveal>
          </div>
          <div>
            <Reveal effect="up" delay={250}>
              <p className="subhead">
                Vitora does not ask customers for blind belief. Traditional
                knowledge is respected, scientific evidence is examined and
                exaggerated claims are rejected.
              </p>
            </Reveal>
            <Reveal effect="up" delay={400}>
              <div className="method-grid" style={{ marginTop: "40px" }}>
                {steps.map((step, index) => (
                  <article className="method-step" key={step.title}>
                    <strong>0{index + 1}</strong>
                    <h2>{step.title}</h2>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Ingredients — both languages */}
      <section className="section dark science-ingredients">
        <div className="shell">
          <Reveal effect="fade">
            <p className="eyebrow">The evidence, ingredient by ingredient</p>
          </Reveal>
          <Reveal effect="mask" delay={80}>
            <h2 className="section-title">
              <SplitWords text="Every ingredient speaks two languages." />
            </h2>
          </Reveal>
          <div className="ingredient-cards">
            {ingredients.map((item, index) => (
              <Reveal effect="up" delay={index * 120} key={item.name}>
                <article className="ingredient-card">
                  <div className="ingredient-figure">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={420}
                      height={420}
                      className={index % 2 ? "drift-reverse" : "drift"}
                    />
                  </div>
                  <h3>{item.name}</h3>
                  <p className="mono ingredient-latin">{item.latin}</p>
                  <p>{item.copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Method — sticky bottle, scrolling steps */}
      <section className="section">
        <div className="shell">
          <Reveal effect="fade">
            <p className="eyebrow">The method</p>
          </Reveal>
          <Reveal effect="mask" delay={80}>
            <h2 className="section-title" style={{ maxWidth: "14ch" }}>
              <SplitWords text="Four steps. No shortcuts." />
            </h2>
          </Reveal>
          <div
            className="method-narrative"
            style={{ marginTop: "clamp(48px, 6vw, 88px)" }}
          >
            <div className="method-visual">
              <Parallax speed={0.35} className="orbit-capsule one">
                <Image
                  src="/images/elements/capsule-single.webp"
                  alt=""
                  width={160}
                  height={160}
                  className="drift"
                  aria-hidden
                />
              </Parallax>
              <Reveal effect="scale">
                <Image
                  src="/images/elements/bottle-front.webp"
                  alt="Vitora Ready bottle"
                  width={613}
                  height={1200}
                />
              </Reveal>
              <Parallax speed={-0.25} className="orbit-capsule two">
                <Image
                  src="/images/elements/capsule-cluster.webp"
                  alt=""
                  width={220}
                  height={240}
                  className="drift-slow"
                  aria-hidden
                />
              </Parallax>
            </div>
            <div className="method-steps-flow">
              {steps.map((step, index) => (
                <Reveal effect="up" key={step.title}>
                  <article className="method-step-full">
                    <strong>0{index + 1}</strong>
                    <span className="draw-line" />
                    <h3 style={{ marginTop: "18px" }}>{step.title}</h3>
                    <p className="copy">{step.copy}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Closer */}
      <section className="section dark science-closer">
        <Parallax speed={0.4} className="closer-capsule left">
          <Image
            src="/images/elements/capsule-single.webp"
            alt=""
            width={150}
            height={150}
            className="drift"
            aria-hidden
          />
        </Parallax>
        <Parallax speed={-0.3} className="closer-capsule right">
          <Image
            src="/images/elements/capsule-single.webp"
            alt=""
            width={150}
            height={150}
            className="drift-reverse"
            aria-hidden
          />
        </Parallax>
        <div className="shell">
          <Reveal effect="scale">
            <Parallax speed={0.12} className="closer-bottle">
              <Image
                src="/images/elements/bottle-splash-hero.webp"
                alt="Vitora Ready bottle with golden splash"
                width={900}
                height={746}
              />
            </Parallax>
          </Reveal>
          <Reveal effect="mask" delay={120}>
            <h2 className="section-title">
              <SplitWords text="Not a shortcut. A system." />
            </h2>
          </Reveal>
          <Reveal effect="up" delay={300}>
            <div
              className="button-row"
              style={{ justifyContent: "center", marginTop: "32px" }}
            >
              <Link className="btn btn-primary" href="/shop">
                Shop Vitora Ready
              </Link>
              <Link className="btn btn-secondary" href="/our-standard">
                Read our standard
              </Link>
            </div>
            <p className="science-research-trail">
              For those who want to follow the source trail: {" "}
              <Link href="/research-notes">research notes ↗</Link>
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
