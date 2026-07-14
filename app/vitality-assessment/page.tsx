import type { Metadata } from "next";
import Image from "next/image";
import { Parallax, Reveal, SplitWords } from "@/components/motion";
import { AssessmentQuiz } from "./quiz";

export const metadata: Metadata = {
  title: "Vitality Test",
  description:
    "A structured vitality profile across energy, sleep, stress, stamina, focus, digestion and routine discipline — with honest, educational recommendations."
};

export default function VitalityAssessmentPage() {
  return (
    <section
      className="section"
      style={{ position: "relative", overflow: "hidden" }}
    >
      <div
        className="float-el"
        style={{ right: "-1%", top: "6%", width: "clamp(70px, 7vw, 110px)", opacity: 0.85 }}
      >
        <Parallax speed={0.3}>
          <Image
            src="/images/elements/capsule-single.webp"
            alt=""
            width={180}
            height={180}
            className="drift-slow"
            aria-hidden
          />
        </Parallax>
      </div>
      <div className="shell grid-2" style={{ alignItems: "start" }}>
        <div>
          <Reveal effect="fade">
            <p className="eyebrow">The Vitality Test</p>
          </Reveal>
          <Reveal effect="mask" delay={80}>
            <h1 className="section-title">
              <SplitWords text="Measure the system behind your energy." />
            </h1>
          </Reveal>
          <Reveal effect="up" delay={250}>
            <p className="copy">
              Thirteen questions across seven domains — energy, sleep, stress
              &amp; recovery, stamina, focus, digestion and routine discipline.
              The structure uses common wellbeing self-assessment patterns, and
              the result is honest: a score, your two weakest domains, and what
              to actually do about them — routine first, formula second.
            </p>
          </Reveal>
          <Reveal effect="up" delay={350}>
            <div className="proof-strip">
              <span className="badge">~3 minutes</span>
              <p>
                Educational, brand-independent scoring. No email required, no
                exaggerated claims.
              </p>
            </div>
          </Reveal>
        </div>
        <Reveal effect="up" delay={200}>
          <AssessmentQuiz />
        </Reveal>
      </div>
    </section>
  );
}
