import Image from "next/image";
import Link from "next/link";
import { articles, complianceDisclaimer, systems, vitoraReady } from "@/data/vitora";
import { NewsletterForm } from "@/components/forms";
import { Parallax, Reveal, SplitWords } from "@/components/motion";
import { QualityGrid, SectionIntro, SystemCard } from "@/components/ui";

export default function HomePage() {
  const ready = systems.find((system) => system.productHandle === "vitora-ready");
  const upcoming = systems.filter((system) => !system.productHandle);

  return (
    <>
      <section className="hero" style={{ overflow: "hidden" }}>
        <div className="shell">
          <div className="grid-2">
            <div className="hero-copy">
              <Reveal effect="fade">
                <p className="eyebrow">Vitora · A system for vitality</p>
              </Reveal>
              <Reveal effect="mask" delay={80}>
                <h1 className="display">
                  Not a shortcut.
                  <br />A system.
                </h1>
              </Reveal>
              <Reveal effect="up" delay={250}>
                <p className="subhead" style={{ maxWidth: "44ch" }}>
                  Modern vitality systems built on Ayurvedic intelligence,
                  responsible formulation and scientific transparency.
                </p>
              </Reveal>
              <Reveal effect="up" delay={350}>
                <div className="button-row" style={{ marginTop: "32px" }}>
                  <Link className="btn btn-primary" href="/systems">
                    Explore the Systems
                  </Link>
                  <Link className="btn btn-secondary" href="/products/vitora-ready">
                    Shop Vitora Ready
                  </Link>
                </div>
              </Reveal>
              <Reveal effect="up" delay={450}>
                <div className="proof-strip">
                  <span className="badge">Available now</span>
                  <p>
                    <strong>Vitora Ready</strong> — 13 extracts + Swarn Bhasm,
                    one capsule a day.{" "}
                    <Link className="text-link" href="/products/vitora-ready">
                      View formula
                    </Link>
                  </p>
                </div>
              </Reveal>
            </div>
            <div className="stage">
              <div className="stage-glow" aria-hidden />
              <div className="stage-rings" aria-hidden>
                <span />
                <span />
                <span />
              </div>
              <div
                className="stage-el stage-ingredient stage-ingredient-capsule"
                style={{ top: "5%", right: "7%", width: "clamp(60px, 6vw, 96px)" }}
              >
                <Parallax speed={0.3}>
                  <Image
                    src="/images/elements/capsule-single.webp"
                    alt=""
                    width={190}
                    height={190}
                    className="drift"
                    aria-hidden
                  />
                </Parallax>
              </div>
              <div
                className="stage-el stage-ingredient stage-ingredient-capsules"
                style={{ bottom: "12%", left: "1%", width: "clamp(84px, 9vw, 136px)" }}
              >
                <Parallax speed={-0.22}>
                  <Image
                    src="/images/elements/capsule-cluster.webp"
                    alt=""
                    width={260}
                    height={287}
                    className="drift-slow"
                    aria-hidden
                  />
                </Parallax>
              </div>
              <div
                className="stage-el stage-ingredient stage-ingredient-root"
                style={{ bottom: "3%", right: "3%", width: "clamp(90px, 9vw, 150px)", opacity: 0.92 }}
              >
                <Parallax speed={0.16}>
                  <Image
                    src="/images/elements/ashwagandha.webp"
                    alt=""
                    width={280}
                    height={221}
                    className="drift-slow"
                    aria-hidden
                  />
                </Parallax>
              </div>
              <div
                className="stage-el stage-ingredient stage-ingredient-kesar"
                style={{ top: "17%", left: "2%", width: "clamp(74px, 8vw, 126px)", opacity: 0.94 }}
              >
                <Parallax speed={-0.18}>
                  <Image
                    src="/images/elements/kesar.webp"
                    alt=""
                    width={240}
                    height={217}
                    className="drift"
                    aria-hidden
                  />
                </Parallax>
              </div>
              <div
                className="stage-el stage-ingredient stage-ingredient-shilajit"
                style={{ top: "39%", right: "-2%", width: "clamp(82px, 8vw, 132px)", opacity: 0.9 }}
              >
                <Parallax speed={0.24}>
                  <Image
                    src="/images/elements/shilajit.webp"
                    alt=""
                    width={240}
                    height={240}
                    className="drift-slow"
                    aria-hidden
                  />
                </Parallax>
              </div>
              <div
                className="stage-el stage-ingredient stage-ingredient-musali"
                style={{ top: "56%", left: "-4%", width: "clamp(92px, 9vw, 156px)", opacity: 0.9 }}
              >
                <Parallax speed={0.2}>
                  <Image
                    src="/images/elements/safed-musali.webp"
                    alt=""
                    width={280}
                    height={220}
                    className="drift-slow"
                    aria-hidden
                  />
                </Parallax>
              </div>
              <div
                className="stage-el stage-ingredient stage-ingredient-orbit"
                style={{ top: "73%", right: "18%", width: "clamp(48px, 5vw, 82px)", opacity: 0.82 }}
              >
                <Parallax speed={-0.14}>
                  <Image
                    src="/images/elements/capsule-single.webp"
                    alt=""
                    width={190}
                    height={190}
                    className="drift"
                    aria-hidden
                  />
                </Parallax>
              </div>
              <Reveal effect="scale" delay={150}>
                <Image
                  className="stage-product"
                  src="/images/elements/bottle-front.webp"
                  alt="Vitora Ready — Ayurvedic capsules for men's energy, stamina and wellness"
                  width={613}
                  height={1200}
                  style={{ width: "clamp(210px, 20vw, 290px)", height: "auto" }}
                  priority
                />
              </Reveal>
              <span className="stage-shadow" aria-hidden />
              <p className="vertical-caption mono">Ready / 30-day routine</p>
            </div>
          </div>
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
                      "Third-party tested",
                      "No exaggerated claims"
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
            copy="Ready is commercially prominent because it is available now. The wider architecture shows where Vitora grows next without distracting from the launch formula."
          />
          <div className="system-grid">
            {ready ? <SystemCard system={ready} dominant /> : null}
            {upcoming.map((system) => (
              <SystemCard system={system} key={system.id} />
            ))}
          </div>
        </div>
      </section>

      <section className="section graphite">
        <div className="shell grid-2">
          <div className="meet-visual">
            <Parallax speed={0.2} className="meet-visual-accent">
              <Image
                src="/images/elements/capsule-single.webp"
                alt=""
                width={90}
                height={90}
                className="drift"
                aria-hidden
              />
            </Parallax>
            <Reveal effect="scale">
              <Image
                src="/images/elements/bottle-upright.webp"
                alt="Vitora Ready bottle"
                width={340}
                height={658}
              />
            </Reveal>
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

      <section className="section dark">
        <div className="shell">
          <SectionIntro
            eyebrow="Quality"
            title="Know what is inside. Know why it is there."
            copy="Verified documentation is not replaced by decorative badges. Missing information remains marked until final data is supplied."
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
