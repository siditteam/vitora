import { NewsletterForm } from "@/components/forms";
import { systems } from "@/data/vitora";

export default function WomensVitalityPage() {
  const system = systems.find((entry) => entry.slug === "womens-vitality")!;
  return (
    <section className="section">
      <div className="shell grid-2">
        <div>
          <p className="eyebrow">{system.number} / {system.name}</p>
          <h1 className="section-title">{system.formula}</h1>
          <p className="subhead">{system.purpose}</p>
          <p className="copy">{system.description}</p>
          <p className="placeholder-note copy">
            Public PCOS, PMOS, metabolic or hormonal claims require final compliance approval.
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
