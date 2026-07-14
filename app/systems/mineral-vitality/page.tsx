import { NewsletterForm } from "@/components/forms";
import { systems } from "@/data/vitora";

export default function MineralVitalityPage() {
  const system = systems.find((entry) => entry.slug === "mineral-vitality")!;
  return (
    <section className="section dark">
      <div className="shell grid-2">
        <div>
          <p className="eyebrow">{system.number} / {system.name}</p>
          <h1 className="section-title">{system.formula}</h1>
          <p className="subhead">{system.purpose}</p>
          <p className="copy">{system.description}</p>
          <p className="placeholder-note copy">
            Purity, provenance, mineral composition and heavy-metal safety must come from verified testing documentation.
          </p>
        </div>
        <div className="card">
          <h2>Join the early list.</h2>
          <NewsletterForm compact />
        </div>
      </div>
    </section>
  );
}
