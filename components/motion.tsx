"use client";

import {
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode
} from "react";

/**
 * Reveal — scroll-triggered entrance.
 * Wraps children in a div carrying data-reveal; when it enters the
 * viewport, `is-inview` is added and CSS handles the transition.
 * Effects: "up" (default), "fade", "scale", "mask".
 */
export function Reveal({
  children,
  effect = "up",
  delay = 0,
  className = "",
  once = true
}: {
  children: ReactNode;
  effect?: "up" | "fade" | "scale" | "mask" | "none";
  delay?: number;
  className?: string;
  once?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.classList.add("is-inview");
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const scrolledPast = entry.boundingClientRect.top < 0;
          if (entry.isIntersecting || scrolledPast) {
            entry.target.classList.add("is-inview");
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            entry.target.classList.remove("is-inview");
          }
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [once]);

  return (
    <div
      ref={ref}
      data-reveal={effect}
      className={className}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

/**
 * Parallax — scroll-linked drift. Moves children vertically at
 * `speed` (positive = slower than scroll, negative = counter-scroll).
 * rAF-throttled; disabled for reduced-motion users.
 */
export function Parallax({
  children,
  speed = 0.12,
  className = ""
}: {
  children: ReactNode;
  speed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const viewport = window.innerHeight;
      if (rect.bottom < -80 || rect.top > viewport + 80) return;
      const progress = (rect.top + rect.height / 2 - viewport / 2) / viewport;
      node.style.transform = `translate3d(0, ${(-progress * speed * 100).toFixed(2)}px, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [speed]);

  return (
    <div ref={ref} className={`parallax ${className}`.trim()}>
      {children}
    </div>
  );
}

/** SplitWords — wraps each word for staggered mask reveals. */
export function SplitWords({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <span key={`${word}-${i}`}>
          <span className="word-mask">
            <span
              className="word"
              style={{ "--word-index": i } as CSSProperties}
            >
              {word}
            </span>
          </span>{" "}
        </span>
      ))}
    </>
  );
}
