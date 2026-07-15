"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Parallax } from "@/components/motion";
import type { HeroProduct } from "@/data/types";

const ROTATE_MS = 6500;

type GarnishItem = {
  key: string;
  src: string;
  width: number;
  height: number;
  drift: "drift" | "drift-slow";
  speed: number;
  style: CSSProperties;
  className?: string;
};

// Same asset pool, reshuffled into a mirrored composition per product so the
// rotator doesn't show identical background garnish behind every slide.
const garnishByProduct: Record<string, GarnishItem[]> = {
  "vitora-ready": [
    {
      key: "capsule-top",
      src: "/images/elements/capsule-single.webp",
      width: 190,
      height: 190,
      drift: "drift",
      speed: 0.34,
      style: { top: "4%", right: "8%", width: "clamp(58px, 5.5vw, 90px)", zIndex: 5 },
      className: "stage-ingredient-capsule"
    },
    {
      key: "cluster-bottom",
      src: "/images/elements/capsule-cluster.webp",
      width: 260,
      height: 287,
      drift: "drift-slow",
      speed: -0.28,
      style: { bottom: "0%", left: "5%", width: "clamp(82px, 8.5vw, 130px)", zIndex: 5 },
      className: "stage-ingredient-capsules"
    },
    {
      key: "ashwagandha",
      src: "/images/elements/ashwagandha.webp",
      width: 280,
      height: 221,
      drift: "drift-slow",
      speed: 0.22,
      style: { bottom: "-1%", right: "4%", width: "clamp(88px, 8.5vw, 142px)", opacity: 0.96, zIndex: 5 },
      className: "stage-ingredient-root"
    },
    {
      key: "kesar",
      src: "/images/elements/kesar.webp",
      width: 240,
      height: 217,
      drift: "drift",
      speed: -0.12,
      style: {
        top: "15%",
        left: "3%",
        width: "clamp(70px, 7.4vw, 116px)",
        opacity: 0.72,
        transform: "rotate(-14deg)",
        zIndex: 1
      },
      className: "stage-ingredient-kesar"
    },
    {
      key: "shilajit",
      src: "/images/elements/shilajit.webp",
      width: 240,
      height: 240,
      drift: "drift-slow",
      speed: 0.14,
      style: {
        top: "38%",
        right: "-1%",
        width: "clamp(78px, 7.5vw, 122px)",
        opacity: 0.68,
        transform: "rotate(8deg)",
        zIndex: 1
      },
      className: "stage-ingredient-shilajit"
    },
    {
      key: "musali",
      src: "/images/elements/safed-musali.webp",
      width: 280,
      height: 220,
      drift: "drift-slow",
      speed: 0.1,
      style: {
        top: "44%",
        left: "-4%",
        width: "clamp(86px, 8vw, 138px)",
        opacity: 0.66,
        transform: "rotate(-8deg)",
        zIndex: 1
      },
      className: "stage-ingredient-musali"
    }
  ],
  "daily-core": [
    {
      key: "shilajit-top",
      src: "/images/elements/shilajit.webp",
      width: 240,
      height: 240,
      drift: "drift",
      speed: 0.3,
      style: { top: "5%", left: "7%", width: "clamp(60px, 6vw, 96px)", opacity: 0.92, zIndex: 4 },
      className: "stage-ingredient-dc-a"
    },
    {
      key: "musali-bottom",
      src: "/images/elements/safed-musali.webp",
      width: 280,
      height: 220,
      drift: "drift-slow",
      speed: -0.22,
      style: { bottom: "12%", right: "1%", width: "clamp(80px, 9vw, 128px)", opacity: 0.9, zIndex: 4 },
      className: "stage-ingredient-dc-b"
    },
    {
      key: "kesar-alt",
      src: "/images/elements/kesar.webp",
      width: 240,
      height: 217,
      drift: "drift-slow",
      speed: 0.16,
      style: {
        bottom: "3%",
        left: "3%",
        width: "clamp(78px, 8vw, 128px)",
        opacity: 0.94,
        transform: "rotate(10deg)",
        zIndex: 4
      },
      className: "stage-ingredient-dc-root"
    },
    {
      key: "ashwagandha-alt",
      src: "/images/elements/ashwagandha.webp",
      width: 280,
      height: 221,
      drift: "drift",
      speed: -0.18,
      style: { top: "17%", right: "2%", width: "clamp(76px, 8vw, 124px)", opacity: 0.9, zIndex: 2 },
      className: "stage-ingredient-dc-kesar"
    },
    {
      key: "cluster-mid",
      src: "/images/elements/capsule-cluster.webp",
      width: 260,
      height: 287,
      drift: "drift-slow",
      speed: 0.24,
      style: {
        top: "39%",
        left: "-2%",
        width: "clamp(76px, 8vw, 120px)",
        opacity: 0.88,
        transform: "rotate(-10deg)",
        zIndex: 2
      },
      className: "stage-ingredient-dc-shilajit"
    },
    {
      key: "capsule-lower",
      src: "/images/elements/capsule-single.webp",
      width: 190,
      height: 190,
      drift: "drift-slow",
      speed: 0.2,
      style: { top: "58%", right: "-4%", width: "clamp(58px, 6vw, 96px)", opacity: 0.85, zIndex: 2 },
      className: "stage-ingredient-dc-musali"
    }
  ]
};

export function HeroCarousel({ products }: { products: HeroProduct[] }) {
  const [active, setActive] = useState(0);
  const [manuallyPaused, setManuallyPaused] = useState(false);
  const [interactionPaused, setInteractionPaused] = useState(false);
  const reducedMotion = useRef(false);
  const touchStartX = useRef<number | null>(null);
  const paused = manuallyPaused || interactionPaused;

  useEffect(() => {
    reducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    if (paused || reducedMotion.current || products.length < 2) return;
    const id = window.setInterval(() => {
      setActive((current) => (current + 1) % products.length);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, [paused, products.length]);

  const goTo = (index: number) =>
    setActive(((index % products.length) + products.length) % products.length);

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || products.length < 2) return;
    const distance = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(distance) < 48) return;
    goTo(active + (distance < 0 ? 1 : -1));
  };

  const active_product = products[active];

  return (
    <div
      className="hero-rotator"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured Vitora products"
      onMouseEnter={() => setInteractionPaused(true)}
      onMouseLeave={() => setInteractionPaused(false)}
      onFocus={() => setInteractionPaused(true)}
      onBlur={() => setInteractionPaused(false)}
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0].clientX;
        setInteractionPaused(true);
      }}
      onTouchEnd={(event) => {
        handleTouchEnd(event);
        setInteractionPaused(false);
      }}
    >
      <div className="grid-2">
        <div className="hero-copy">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`hero-copy-slide ${index === active ? "is-active" : ""}`}
              inert={index === active ? undefined : true}
              aria-hidden={index === active ? undefined : true}
            >
              <p className="eyebrow">{product.eyebrow}</p>
              <h1 className="display">
                {product.headlineLines.map((line, lineIndex) => (
                  <span key={line}>
                    {lineIndex > 0 ? <br /> : null}
                    {line}
                  </span>
                ))}
              </h1>
              <p className="subhead" style={{ maxWidth: "44ch" }}>
                {product.sub}
              </p>
              <div className="button-row" style={{ marginTop: "32px" }}>
                <Link className="btn btn-primary" href={product.ctaPrimary.href}>
                  {product.ctaPrimary.label}
                </Link>
                <Link className="btn btn-secondary" href={product.ctaSecondary.href}>
                  {product.ctaSecondary.label}
                </Link>
              </div>
              <div className="proof-strip">
                <span className="badge">{product.proofBadge}</span>
                <p>
                  <strong>{product.proofText}</strong>{" "}
                  <Link className="text-link" href={product.formulaHref}>
                    View formula
                  </Link>
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="stage">
          <div className="stage-glow" aria-hidden />
          <div className="stage-rings" aria-hidden>
            <span />
            <span />
            <span />
          </div>
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`hero-garnish-slide ${index === active ? "is-active" : ""}`}
              aria-hidden
            >
              {(garnishByProduct[product.id] ?? garnishByProduct["vitora-ready"]).map((item) => (
                <div
                  key={item.key}
                  className={`stage-el stage-ingredient ${item.className ?? ""}`.trim()}
                  style={item.style}
                >
                  <Parallax speed={item.speed}>
                    <Image
                      src={item.src}
                      alt=""
                      width={item.width}
                      height={item.height}
                      className={item.drift}
                      aria-hidden
                    />
                  </Parallax>
                </div>
              ))}
            </div>
          ))}

          <div className="hero-bottle-stack">
            {products.map((product, index) => (
              <div
              key={product.id}
              className={`hero-bottle-slide ${index === active ? "is-active" : ""}`}
              data-product={product.id}
                aria-hidden={index === active ? undefined : true}
              >
                <Image
                  className="stage-product"
                  src={product.bottleImage}
                  alt={product.bottleAlt}
                  width={product.bottleWidth}
                  height={product.bottleHeight}
                  loading="eager"
                  style={{
                    width: `calc(clamp(210px, 20vw, 290px) * ${product.bottleScale})`,
                    height: "auto"
                  }}
                />
              </div>
            ))}
          </div>
          <span className="stage-shadow" aria-hidden />
          <p className="vertical-caption mono">{active_product.sideLabel}</p>
        </div>
      </div>

      {products.length > 1 ? (
        <div className="hero-switcher">
          <button
            className="hero-switcher-arrow"
            type="button"
            onClick={() => goTo(active - 1)}
            aria-label="Previous product"
          >
            ‹
          </button>
          <div className="hero-dots" role="tablist" aria-label="Choose a product">
            {products.map((product, index) => (
              <button
                key={product.id}
                type="button"
                role="tab"
                className={`hero-dot ${index === active ? "is-active" : ""}`}
                aria-selected={index === active}
                aria-label={`Show ${product.eyebrow.replace(/^Vitora\s*·\s*/i, "")}`}
                onClick={() => goTo(index)}
              />
            ))}
          </div>
          <button
            className="hero-switcher-arrow"
            type="button"
            onClick={() => goTo(active + 1)}
            aria-label="Next product"
          >
            ›
          </button>
          <button
            className="hero-pause mono"
            type="button"
            aria-pressed={manuallyPaused}
            onClick={() => setManuallyPaused((current) => !current)}
          >
            {manuallyPaused ? "Play" : "Pause"}
          </button>
        </div>
      ) : null}
    </div>
  );
}
