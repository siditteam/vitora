import type { Metadata } from "next";
import Image from "next/image";
import { systems } from "@/data/vitora";
import { Parallax, Reveal, SplitWords } from "@/components/motion";
import { SystemCard } from "@/components/ui";

export const metadata: Metadata = {
  title: "Systems",
  description:
    "Every Vitora system pairs a formula with a daily practice. Vitora Ready and Daily Core are available now."
};

export default function SystemsPage() {
  return (
    <section
      className="section"
      style={{ position: "relative", overflow: "hidden" }}
    >
      <div
        className="float-el"
        style={{ right: "1%", top: "48px", width: "clamp(72px, 8vw, 120px)" }}
      >
        <Parallax speed={0.3}>
          <Image
            src="/images/elements/capsule-single.webp"
            alt=""
            width={120}
            height={120}
            className="drift-slow"
            aria-hidden
          />
        </Parallax>
      </div>
      <div className="shell">
        <div className="section-intro">
          <Reveal effect="fade">
            <p className="eyebrow">Systems</p>
          </Reveal>
          <Reveal effect="mask" delay={80}>
            <h1 className="section-title">
              <SplitWords text="Choose your system for vitality." />
            </h1>
          </Reveal>
          <Reveal effect="up" delay={250}>
            <p className="copy">
              Every Vitora system pairs a clearly defined formula with a daily
              practice. Choose Vitora Ready for men&apos;s energy, stamina and
              wellness, or Daily Core for unisex everyday balance and resilience.
              Future systems extend the same disciplined approach to new needs.
            </p>
          </Reveal>
        </div>
        <Reveal effect="none">
          <div className="system-grid stagger">
            {systems.map((system) => (
              <SystemCard
                system={system}
                dominant={system.productHandle === "vitora-ready"}
                key={system.id}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
