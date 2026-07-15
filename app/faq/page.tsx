import { Accordion } from "@/components/accordion";
import { complianceDisclaimer } from "@/data/vitora";

export default function FaqPage() {
  return (
    <section className="section">
      <div className="shell">
        <p className="eyebrow">FAQ</p>
        <h1 className="section-title">Clear answers before claims.</h1>
        <Accordion
          items={[
            {
              title: "Is Vitora only for men?",
              content: <p className="copy">No. Vitora Ready is designed for men, while Daily Core is a unisex formula for everyday vitality, balance and resilience.</p>
            },
            {
              title: "Is Vitora Ready a sex-performance product?",
              content: <p className="copy">No. It is positioned for men&apos;s daily vitality, stamina, stress resilience and overall wellness.</p>
            },
            {
              title: "How does Vitora present quality information?",
              content: <p className="copy">Vitora uses product packing specifications for ingredient identities, quantities, manufacturing information and pack standards. Independent testing claims are published only when supporting documentation is available.</p>
            },
            {
              title: "Does the Vitality Assessment diagnose conditions?",
              content: <p className="copy">No. It is an educational system finder and does not replace medical advice.</p>
            }
          ]}
        />
        <p className="placeholder-note copy">{complianceDisclaimer}</p>
      </div>
    </section>
  );
}
