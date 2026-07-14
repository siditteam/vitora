import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Parallax, Reveal, SplitWords } from "@/components/motion";
import { vitoraReady } from "@/data/vitora";

export const metadata: Metadata = {
  title: "Shop",
  description: "Vitora Ready is available now."
};

export default function ShopPage() {
  return (
    <section className="section">
      <div className="shell grid-2">
        <div className="stage">
          <div className="stage-glow" aria-hidden />
          <div className="stage-rings" aria-hidden>
            <span />
            <span />
          </div>
          <div
            className="stage-el"
            style={{ top: "4%", right: "6%", width: "clamp(56px, 6vw, 90px)" }}
          >
            <Parallax speed={0.3}>
              <Image
                src="/images/elements/capsule-single.webp"
                alt=""
                width={180}
                height={180}
                className="drift"
                aria-hidden
              />
            </Parallax>
          </div>
          <div
            className="stage-el"
            style={{ bottom: "10%", left: "0%", width: "clamp(80px, 9vw, 130px)" }}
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
          <Reveal effect="scale">
            <Image
              className="stage-product"
              src="/images/elements/bottle-upright.webp"
              alt="Vitora Ready — Ayurvedic capsules for men's energy, stamina and wellness"
              width={620}
              height={1200}
              style={{ width: "clamp(200px, 19vw, 270px)", height: "auto" }}
              priority
            />
          </Reveal>
          <span className="stage-shadow" aria-hidden />
          <p className="vertical-caption mono">Ready / 30-day routine</p>
        </div>
        <div>
          <Reveal effect="fade">
            <p className="eyebrow">Shop</p>
          </Reveal>
          <Reveal effect="mask" delay={80}>
            <h1 className="section-title">
              <SplitWords text="Vitora Ready is available now." />
            </h1>
          </Reveal>
          <Reveal effect="up" delay={220}>
            <p className="copy">{vitoraReady.subtitle}</p>
          </Reveal>
          <Reveal effect="up" delay={320}>
            <div className="purchase-meta">
              <span>{vitoraReady.price}</span>
              <span>{vitoraReady.size}</span>
              <span>{vitoraReady.routineLength}</span>
            </div>
          </Reveal>
          <Reveal effect="up" delay={420}>
            <div className="button-row">
              <Link className="btn btn-primary" href="/products/vitora-ready">
                Shop Vitora Ready
              </Link>
              <Link className="btn btn-secondary" href="/ayurveda-science">
                See the science
              </Link>
            </div>
          </Reveal>
          <Reveal effect="up" delay={520}>
            <div className="proof-strip">
              <span className="badge">Available now</span>
              <p>
                13 Ayurvedic extracts + Swarn Bhasm — one capsule a day.{" "}
                <Link className="text-link" href="/products/vitora-ready">
                  View formula
                </Link>
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
