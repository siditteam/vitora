import { complianceDisclaimer } from "@/data/vitora";

export default function DisclaimerPage() {
  return (
    <section className="section">
      <div className="shell">
        <p className="eyebrow">Legal</p>
        <h1 className="section-title">Health Disclaimer</h1>
        <p className="copy">{complianceDisclaimer}</p>
        <p className="placeholder-note copy">[MARKET-SPECIFIC DISCLAIMER REVIEW REQUIRED]</p>
      </div>
    </section>
  );
}
