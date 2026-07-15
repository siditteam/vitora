"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AddToBagButton } from "@/components/add-to-bag-button";
import { Parallax } from "@/components/motion";
import type { HeroProduct } from "@/data/types";

const ROTATE_MS = 7000;

export function ShopShowcase({ products }: { products: HeroProduct[] }) {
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

  const activeProduct = products[active];
  const nextProduct = products[(active + 1) % products.length];
  const productHref = (handle: string) => `/products/${handle}`;

  return (
    <div
      className="shop-showcase"
      role="region"
      aria-roledescription="carousel"
      aria-label="Shop the Vitora lineup"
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

          <div className="shop-bottle-stack">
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
                    width: `calc(clamp(200px, 19vw, 270px) * ${product.bottleScale})`,
                    height: "auto"
                  }}
                />
              </div>
            ))}
          </div>
          <span className="stage-shadow" aria-hidden />
          <p className="vertical-caption mono">{activeProduct.sideLabel}</p>
        </div>

        <div className="shop-showcase-copy">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`shop-copy-slide ${index === active ? "is-active" : ""}`}
              inert={index === active ? undefined : true}
              aria-hidden={index === active ? undefined : true}
            >
              <div className="shop-status-row">
                <p className="eyebrow">Shop</p>
                <span className="badge">{product.proofBadge}</span>
              </div>
              <h1 className="section-title">{product.name}</h1>
              <p className="copy">{product.sub}</p>
              <p className="mono shop-ingredients-line">{product.ingredientsLine}</p>
              <div className="button-row">
                <AddToBagButton productTitle={product.name} />
                <Link className="btn btn-secondary" href={productHref(product.handle)}>
                  View product
                </Link>
              </div>
              <div className="shop-product-details">
                <div className="shop-description-block">
                  <p className="mono">About the formula</p>
                  <p>{product.description}</p>
                </div>
                <div>
                  <p className="mono">Designed to support</p>
                  <ul className="shop-benefit-grid">
                    {product.benefits.map((benefit) => (
                      <li key={benefit}>{benefit}</li>
                    ))}
                  </ul>
                </div>
                <div className="shop-routine-facts" aria-label={`${product.name} routine details`}>
                  {product.routineFacts.map((fact) => (
                    <span key={fact}>{fact}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {products.length > 1 ? (
            <button
              type="button"
              className="shop-next-up"
              onClick={() => goTo(active + 1)}
            >
              <span className="shop-next-up-thumb">
                <Image
                  src={nextProduct.bottleImage}
                  alt=""
                  width={nextProduct.bottleWidth}
                  height={nextProduct.bottleHeight}
                  aria-hidden
                />
              </span>
              <span className="shop-next-up-copy">
                <span className="mono">Next up</span>
                <strong>{nextProduct.name}</strong>
              </span>
            </button>
          ) : null}

          {products.length > 1 ? (
            <div className="hero-switcher shop-switcher">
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
                    aria-label={`Show ${product.name}`}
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
      </div>
    </div>
  );
}
