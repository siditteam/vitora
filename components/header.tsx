"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "./cart-context";

const nav = [
  ["Shop", "/shop"],
  ["Systems", "/systems"],
  ["Our Standard", "/our-standard"],
  ["Ayurveda + Science", "/ayurveda-science"],
  ["Journal", "/journal"],
  ["About", "/about"]
];

export function Header() {
  const [open, setOpen] = useState(false);
  const { items, openCart } = useCart();
  const count = items.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  return (
    <header className="site-header">
      <div className="announcement">
        Vitora Ready + Daily Core · Available now
      </div>
      <nav className="nav shell" aria-label="Primary navigation">
        <Link className="wordmark" href="/" onClick={() => setOpen(false)}>
          <Image
            className="wordmark-mark"
            src="/brand/vitora-logo-black-trimmed.png"
            alt="Vitora"
            width={220}
            height={41}
            priority
          />
        </Link>
        <div className="desktop-nav">
          {nav.map(([label, href]) => (
            <Link href={href} key={href}>
              {label}
            </Link>
          ))}
        </div>
        <div className="nav-actions">
          <Link className="find-system" href="/vitality-assessment">
            Find Your System
          </Link>
          <button className="bag-button" onClick={openCart} aria-label={`Open bag, ${count} items`}>
            Bag {count > 0 ? count : ""}
          </button>
          <button
            className="menu-button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            Menu
          </button>
        </div>
      </nav>
      <div
        id="mobile-menu"
        className={`mobile-menu ${open ? "is-open" : ""}`}
        aria-hidden={!open}
        inert={open ? undefined : true}
      >
        <div className="shell mobile-menu-inner">
          {nav.map(([label, href]) => (
            <Link href={href} key={href} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          <Link href="/vitality-assessment" onClick={() => setOpen(false)}>
            Find Your System
          </Link>
        </div>
      </div>
    </header>
  );
}
