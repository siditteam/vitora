import { NewsletterForm } from "@/components/forms";
import { systems } from "@/data/vitora";

export default function DailyVitalityPage() {
  const system = systems.find((entry) => entry.slug === "daily-vitality")!;
  return <ComingSoonSystem system={system} />;
}

function ComingSoonSystem({ system }: { system: (typeof systems)[number] }) {
  return (
    <section className="section">
      <div className="shell grid-2">
        <div>
          <p className="eyebrow">{system.number} / {system.name}</p>
          <h1 className="section-title">{system.formula}</h1>
          <p className="subhead">{system.purpose}</p>
          <p className="copy">{system.description}</p>
          <span className="badge">{system.status}</span>
        </div>
        <div className="card">
          <h2>Join the early list.</h2>
          <NewsletterForm compact />
        </div>
      </div>
    </section>
  );
}
