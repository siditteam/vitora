import { ContactForm } from "@/components/forms";

export default function ContactPage() {
  return (
    <section className="section">
      <div className="shell grid-2">
        <div>
          <p className="eyebrow">Contact</p>
          <h1 className="section-title">Questions, partners and support.</h1>
          <p className="copy">
            Ask about a formula, an order, distribution or the Vitora approach.
            Share a few details and the right member of the team will respond.
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
