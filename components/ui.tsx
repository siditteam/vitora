import Image from "next/image";
import Link from "next/link";
import type { Product, System } from "@/data/types";

export function SectionIntro({
  eyebrow,
  title,
  copy,
  dark = false
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  dark?: boolean;
}) {
  return (
    <div className="section-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {copy ? <p className={`copy ${dark ? "dark-copy" : ""}`}>{copy}</p> : null}
    </div>
  );
}

export function ProductVisual({
  compact = false,
  variant = "slate"
}: {
  compact?: boolean;
  variant?: "slate" | "studio";
}) {
  const src =
    variant === "studio" ? "/product/vitora-ready-hero-studio-v2.png" : "/product/vitora-ready-hero-slate-v2.png";
  return (
    <div className={`media-panel ${compact ? "compact" : ""}`} aria-label="Vitora Ready product visual">
      <Image
        src={src}
        alt="Vitora Ready — Ayurvedic capsules for men's energy, stamina and wellness"
        fill
        sizes="(max-width: 860px) 100vw, 50vw"
        style={{ objectFit: "cover" }}
        priority={!compact}
      />
    </div>
  );
}

export function SystemCard({ system, dominant = false }: { system: System; dominant?: boolean }) {
  const href = system.productHandle
    ? `/products/${system.productHandle}`
    : `/systems/${system.slug}`;
  return (
    <article className={`system-card ${dominant ? "dominant" : ""}`}>
      <div className="system-card-top">
        <span className="mono">{system.number}</span>
        <span className="badge">{system.status}</span>
      </div>
      {system.productImage ? (
        <div className="system-card-product">
          <Image
            src={system.productImage}
            alt={system.productImageAlt ?? `${system.formula} product`}
            width={320}
            height={320}
            sizes="(max-width: 720px) 70vw, 22vw"
          />
        </div>
      ) : null}
      <h3>{system.name}</h3>
      <p className="formula">{system.formula}</p>
      <p className="copy">{system.purpose}</p>
      {system.ritual ? (
        <div className="ritual-note">
          <p className="mono ritual-name">{system.ritual.name}</p>
          <p className="copy">{system.ritual.practice}</p>
        </div>
      ) : null}
      <Link className="text-link" href={href}>
        {system.productHandle ? "Shop the formula" : "View system"}
      </Link>
    </article>
  );
}

export function QualityGrid({ className = "" }: { className?: string }) {
  const modules = [
    ["Ingredient clarity", "Botanical identities stated"],
    ["Formula transparency", "Per-capsule quantities stated"],
    ["Manufacturing standard", "GMP-certified facility"],
    ["Product classification", "Ayurvedic proprietary medicine"],
    ["Manufacturer", "Earth's Soul Ayurveda Pvt. Ltd."],
    ["Manufacturing licence", "A-4785/2019"],
    ["Pack standards", "ISO · GMP · AYUSH"],
    ["Country of manufacture", "India · Greater Noida, Uttar Pradesh"]
  ];

  return (
    <div className={`quality-grid ${className}`.trim()}>
      {modules.map(([title, status]) => (
        <div className="quality-module" key={title}>
          <h3>{title}</h3>
          <p className="mono">{status}</p>
        </div>
      ))}
    </div>
  );
}

export function IngredientTable({ product }: { product: Product }) {
  return (
    <div className="ingredient-table" role="table" aria-label="Ingredient information">
      <div className="ingredient-row ingredient-head" role="row">
        <span>Ingredient</span>
        <span>Role</span>
        <span>Verification</span>
      </div>
      {product.ingredients.map((ingredient) => (
        <div className="ingredient-row" role="row" key={ingredient.commonName}>
          <span>
            <strong>{ingredient.commonName}</strong>
            <small>{ingredient.botanicalName}</small>
          </span>
          <span>{ingredient.formulationRole}</span>
          <span className="mono">{ingredient.quantity}</span>
        </div>
      ))}
    </div>
  );
}
