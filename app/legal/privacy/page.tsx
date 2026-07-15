export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      copy="Vitora uses the information you choose to provide to respond to enquiries, manage orders and deliver requested communications. Order and payment information may be processed by the commerce and payment providers identified during checkout. You may contact Vitora to ask about your personal information or communication preferences."
    />
  );
}

function LegalPage({ title, copy }: { title: string; copy: string }) {
  return (
    <section className="section">
      <div className="shell">
        <p className="eyebrow">Legal</p>
        <h1 className="section-title">{title}</h1>
        <p className="copy">{copy}</p>
      </div>
    </section>
  );
}
