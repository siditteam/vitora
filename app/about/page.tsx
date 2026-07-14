import Image from "next/image";
import { Parallax, Reveal, SplitWords } from "@/components/motion";

export default function AboutPage() {
  return (
    <section
      className="section"
      style={{ position: "relative", overflow: "hidden" }}
    >
      <div
        className="float-el"
        style={{ right: "2%", bottom: "4%", width: "clamp(90px, 10vw, 160px)", opacity: 0.9 }}
      >
        <Parallax speed={-0.2}>
          <Image
            src="/images/elements/safed-musali.webp"
            alt=""
            width={260}
            height={221}
            className="drift-slow"
            aria-hidden
          />
        </Parallax>
      </div>
      <div className="shell grid-2">
        <div>
          <Reveal effect="fade">
            <p className="eyebrow">About</p>
          </Reveal>
          <Reveal effect="mask" delay={80}>
            <h1 className="section-title">
              <SplitWords text="A global vitality house shaped by system thinking." />
            </h1>
          </Reveal>
        </div>
        <Reveal effect="up" delay={250}>
          <p className="subhead">
            Vitora exists to make Ayurveda credible, contemporary and desirable
            for global customers who value quality, transparency and
            disciplined routines. The brand begins with Vitora Ready and grows
            into a broader architecture for daily health.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
