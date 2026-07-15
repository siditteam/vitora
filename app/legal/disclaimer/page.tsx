import { complianceDisclaimer } from "@/data/vitora";

export default function DisclaimerPage() {
  return (
    <section className="section">
      <div className="shell">
        <p className="eyebrow">Legal</p>
        <h1 className="section-title">Health Disclaimer</h1>
        <p className="copy">{complianceDisclaimer}</p>
        <p className="copy">
          Always follow the directions and warnings shown on the product pack. Stop
          use and seek professional advice if you experience an adverse reaction.
        </p>
      </div>
    </section>
  );
}
