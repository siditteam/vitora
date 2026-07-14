export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" copy="[FINAL PRIVACY POLICY REQUIRED]" />;
}

function LegalPage({ title, copy }: { title: string; copy: string }) {
  return (
    <section className="section">
      <div className="shell">
        <p className="eyebrow">Legal</p>
        <h1 className="section-title">{title}</h1>
        <p className="placeholder-note copy">{copy}</p>
      </div>
    </section>
  );
}
