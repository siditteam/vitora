import { ContactForm } from "@/components/forms";

export default function ContactPage() {
  return (
    <section className="section">
      <div className="shell grid-2">
        <div>
          <p className="eyebrow">Contact</p>
          <h1 className="section-title">Questions, partners and support.</h1>
          <p className="copy">
            Use this prototype form for routing structure. Connect a verified support
            inbox or CRM before launch.
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
