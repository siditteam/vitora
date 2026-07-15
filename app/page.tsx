import Image from "next/image";
import Link from "next/link";
import { articles, complianceDisclaimer, heroProducts, systems, vitoraReady } from "@/data/vitora";
import { NewsletterForm } from "@/components/forms";
import { HeroCarousel } from "@/components/hero-carousel";
import { MarketingVideos } from "@/components/marketing-videos";
import { Parallax, Reveal, SplitWords } from "@/components/motion";
import { QualityGrid, SectionIntro, SystemCard } from "@/components/ui";

export default function HomePage() {
  const available = systems.filter((system) => system.productHandle);
  const upcoming = systems.filter((system) => !system.productHandle);

  return (
    <>
      <section className="hero" style={{ overflow: "hidden" }}>
        <div className="shell">
          <HeroCarousel products={heroProducts} />
          <Reveal effect="fade" delay={300}>
            <div
              className="ticker mono"
              style={{ marginTop: "clamp(28px, 4vw, 48px)" }}
              aria-hidden
            >
              <div className="ticker-track">
                {[0, 1].map((copy) => (
                  <span key={copy}>
                    {[
                      "13 Ayurvedic Extracts",
                      "Swarn Bhasm",
                      "Ashwagandha",
                      "Shilajit",
                      "Safed Musali",
                      "Kesar",
                      "Clearly stated quantities",
                      "30-day daily systems"
                    ].map((item) => (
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

      <section className="section dark">
        <div className="shell grid-2">
          <Reveal effect="mask">
            <h2 className="section-title">
              <SplitWords text="Your health is not one thing." />
            </h2>
          </Reveal>
          <Reveal effect="up" delay={150}>
            <p className="subhead">
              Energy, metabolism, stress, hormones, sleep, digestion, recovery and
              daily habits work together. Vitora builds systems around that
              connection.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionIntro
            eyebrow="Systems"
            title="Explore the Vitora systems."
            copy="Choose between two available daily systems, each built around a clear purpose, a transparent formula and a repeatable routine."
          />
          <div className="system-grid">
            {available.map((system) => (
              <SystemCard
                system={system}
                dominant={system.productHandle === "vitora-ready"}
                key={system.id}
              />
            ))}
            {upcoming.map((system) => (
              <SystemCard system={system} key={system.id} />
            ))}
          </div>
        </div>
      </section>

      <section className="section graphite ready-spotlight" id="vitora-ready-spotlight">
        <div className="shell grid-2">
          <div className="ready-splash-visual">
            <span className="ready-splash-orbit" aria-hidden />
            <Reveal effect="scale">
              <Image
                src="/images/elements/bottle-splash-hero.webp"
                alt="Vitora Ready bottle surrounded by a warm golden splash and capsules"
                width={1200}
                height={1200}
                sizes="(max-width: 860px) 100vw, 52vw"
              />
            </Reveal>
            <p className="ready-splash-code mono">Ready / System 01</p>
          </div>
          <div>
            <Reveal effect="fade">
              <p className="eyebrow">The first Vitora system</p>
            </Reveal>
            <Reveal effect="mask" delay={80}>
              <h2 className="section-title">
                <SplitWords text="Meet Vitora Ready." />
              </h2>
            </Reveal>
            <Reveal effect="up" delay={200}>
              <p className="copy">
                {vitoraReady.subtitle} 30 capsules. A considered daily routine.
              </p>
            </Reveal>
            <Reveal effect="up" delay={300}>
              <div className="button-row">
                <Link className="btn btn-primary" href="/products/vitora-ready">
                  Shop Vitora Ready
                </Link>
                <Link className="btn btn-secondary" href="/products/vitora-ready#formula">
                  Explore the Formula
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section marketing-video-section">
        <div className="shell">
          <SectionIntro
            eyebrow="Vitora in motion"
            title="Ready looks like this."
            copy="Three short films about the product, the routine and how Ready fits into real life."
          />
          <MarketingVideos />
        </div>
      </section>

      <section className="section">
        <div className="shell grid-2">
          <div>
            <Reveal effect="fade">
              <p className="eyebrow">Philosophy</p>
            </Reveal>
            <Reveal effect="mask" delay={80}>
              <h2 className="section-title">
                <SplitWords text="The habit is the medicine." />
              </h2>
            </Reveal>
          </div>
          <Reveal effect="up" delay={200}>
            <p className="subhead">
              No capsule replaces sleep, movement, nutrition or self-respect. Vitora
              formulas are designed to support the habits and biological systems
              behind long-term vitality.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section stone">
        <div className="shell">
          <SectionIntro
            eyebrow="The Vitora Method"
            title="Ancient intelligence, translated for modern life."
          />
          <div className="method-grid">
            {[
              ["01", "Understand", "Begin with the physiological system and modern lifestyle pressure being addressed."],
              ["02", "Formulate", "Bring together Ayurvedic knowledge and contemporary formulation standards."],
              ["03", "Verify", "Prioritise responsible sourcing, testing, transparent quantities and clear product information."],
              ["04", "Practise", "Build the formula into a repeatable daily routine."]
            ].map(([number, title, copy], index) => (
              <Reveal effect="up" delay={index * 100} key={number}>
                <article className="method-step">
                  <strong>{number}</strong>
                  <h3>{title}</h3>
                  <p className="copy">{copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell grid-2">
          <div>
            <p className="eyebrow">Ayurveda + Science</p>
            <h2 className="section-title">
              Ancient intelligence should not require blind belief.
            </h2>
            <p className="copy">
              Vitora presents Ayurvedic ingredients through clear language,
              transparent formulation and modern quality standards.
            </p>
            <div className="button-row">
              <Link className="btn btn-dark" href="/ayurveda-science">
                Our formulation philosophy
              </Link>
              <Link className="btn btn-secondary" href="/our-standard">
                View our standard
              </Link>
            </div>
          </div>
          <div className="card">
            <p>Traditional knowledge is respected.</p>
            <p>Scientific evidence is examined.</p>
            <p>Exaggerated claims are rejected.</p>
          </div>
        </div>
      </section>

      <section className="section ready-ritual-section" id="daily-ritual">
        <div className="shell grid-2 ready-ritual-layout">
          <div className="ready-ritual-visual">
            <span className="ready-ritual-ring" aria-hidden />
            <Parallax speed={0.12}>
              <Image
                src="/images/elements/bottle-upright.webp"
                alt="Vitora Ready bottle"
                width={613}
                height={1200}
                sizes="(max-width: 860px) 72vw, 36vw"
              />
            </Parallax>
            <span className="ready-ritual-shadow" aria-hidden />
            <p className="ready-ritual-code mono">Ready / Daily practice</p>
          </div>
          <div className="ready-ritual-copy">
            <p className="eyebrow">Daily ritual</p>
            <h2 className="section-title">Designed to become part of the day.</h2>
            <p className="copy">
              Vitora Ready works best as a considered practice: clear directions,
              consistent use and the daily foundations that support long-term vitality.
            </p>
            <div className="ready-ritual-steps">
              {[
                ["01", "Follow the label", "Use according to the approved product directions."],
                ["02", "Stay consistent", "Build the formula into a routine you can repeat."],
                ["03", "Support the system", "Prioritise sleep, movement, nutrition and recovery."]
              ].map(([number, title, copy]) => (
                <article key={number}>
                  <span className="mono">{number}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{copy}</p>
                  </div>
                </article>
              ))}
            </div>
            <Link className="btn btn-dark" href="/products/vitora-ready">
              Explore Vitora Ready
            </Link>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="shell">
          <SectionIntro
            eyebrow="Quality"
            title="Know what is inside. Know why it is there."
            copy="Every formula begins with clearly stated ingredients, botanical identities, per-capsule quantities and responsible directions for use."
            dark
          />
          <QualityGrid />
        </div>
      </section>

      <section className="section">
        <div className="shell grid-2">
          <div>
            <p className="eyebrow">Vitality Profile</p>
            <h2 className="section-title">Find the system that fits your routine.</h2>
            <p className="copy">
              Answer a few questions about your goals, habits and current priorities.
              The result does not diagnose or claim medical suitability.
            </p>
            <Link className="btn btn-primary" href="/vitality-assessment">
              Take the Vitality Assessment
            </Link>
          </div>
          <div className="placeholder-note copy">{complianceDisclaimer}</div>
        </div>
      </section>

      <section className="section stone">
        <div className="shell">
          <SectionIntro eyebrow="Journal" title="Vitality, made clearer." />
          <div className="journal-grid">
            {articles.map((article) => (
              <Link className="journal-card" href={`/journal/${article.slug}`} key={article.slug}>
                <p className="mono">{article.category}</p>
                <h3>{article.title}</h3>
                <p className="copy">{article.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="shell grid-2">
          <div>
            <p className="eyebrow">Newsletter</p>
            <h2 className="section-title">Build the system with us.</h2>
          </div>
          <NewsletterForm compact />
        </div>
      </section>
    </>
  );
}
