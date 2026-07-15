import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Research Notes",
  description:
    "A quiet record of the published references and formulation knowledge that inform Vitora."
};

const publishedReferences = [
  {
    index: "01",
    subject: "Kesar / Saffron",
    title: "Saffron across traditional medical systems",
    detail:
      "A review of Crocus sativus across Persian, Ayurvedic, Unani and Chinese traditions.",
    href: "https://pubmed.ncbi.nlm.nih.gov/33327732/",
    source: "PubMed"
  },
  {
    index: "02",
    subject: "Ashwagandha",
    title: "A rasayana with a long Ayurvedic lineage",
    detail:
      "Historical and scientific context for Withania somnifera and its place in Ayurveda.",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3252722/",
    source: "PubMed Central"
  },
  {
    index: "03",
    subject: "Shilajit",
    title: "Traditional use and modern scientific interest",
    detail:
      "A review of Shilajit’s traditional position and the questions examined by modern research.",
    href: "https://pubmed.ncbi.nlm.nih.gov/21530631/",
    source: "PubMed"
  },
  {
    index: "04",
    subject: "Safed Musali",
    title: "A botanical shaped by place and practice",
    detail:
      "Ethnographic context for Chlorophytum borivilianum, its cultivation and use in India.",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3331025/",
    source: "PubMed Central"
  }
];

const manufacturingReferences = [
  {
    label: "The manufacturing team",
    title: "Earth’s Soul Ayurveda",
    copy:
      "Earth’s Soul describes an in-house laboratory and R&D team working across Ayurvedic proprietary medicines, nutraceuticals, botanical preparations and capsules at its Greater Noida operation.",
    href: "https://www.earthssoulayurveda.com/about-us.html",
    source: "Earth’s Soul profile"
  },
  {
    label: "A public industry record",
    title: "Ayushexcil membership",
    copy:
      "Earth’s Soul Ayurveda is listed by the Ayurveda products export council for Ayurvedic and herbal products. This is a record of industry participation, not a clinical endorsement.",
    href: "https://ayushexcil.in/img/election/Members%20to%20be%20inducted%20for%20Website.pdf",
    source: "Ayushexcil"
  },
  {
    label: "Earlier formulation experience",
    title: "Nature Code Vitasoul",
    copy:
      "Vitasoul appears within Earth’s Soul’s publicly listed Nature Code range. It represents prior team experience with a multi-ingredient Ayurvedic vitality capsule; Daily Core remains its own Vitora formulation and product.",
    href: "https://naturecodeindia.com/products/vitasoul",
    source: "Nature Code product record"
  }
];

export default function ResearchNotesPage() {
  return (
    <>
      <section className="section research-notes-hero">
        <div className="shell research-notes-hero-grid">
          <div>
            <p className="eyebrow">Research notes / for the curious</p>
            <h1 className="section-title">The source trail, kept open.</h1>
          </div>
          <div className="research-notes-intro">
            <p className="subhead">
              Vitora is built from more than one kind of knowing: published research,
              inherited Ayurvedic practice and the practical intelligence of people who
              formulate and manufacture every day.
            </p>
            <p className="copy">
              These notes are here for readers who want to go beyond the front label.
              They provide context, not promises of treatment or guaranteed outcomes.
            </p>
          </div>
        </div>
      </section>

      <section className="section dark research-ledger">
        <div className="shell">
          <div className="research-section-heading">
            <p className="eyebrow">01 / Published references</p>
            <h2 className="section-title">Where the wider record begins.</h2>
          </div>
          <div className="research-reference-list">
            {publishedReferences.map((reference) => (
              <a
                className="research-reference-row"
                href={reference.href}
                target="_blank"
                rel="noreferrer"
                key={reference.subject}
              >
                <span className="mono research-reference-index">{reference.index}</span>
                <span>
                  <span className="mono research-reference-subject">{reference.subject}</span>
                  <strong>{reference.title}</strong>
                  <span>{reference.detail}</span>
                </span>
                <span className="mono research-reference-source">
                  {reference.source} ↗
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section research-ground">
        <div className="shell">
          <div className="research-ground-intro">
            <p className="eyebrow">02 / From the formulation floor</p>
            <h2 className="section-title">Knowledge with soil on its hands.</h2>
            <p className="subhead">
              Vitora is developed in close collaboration with Earth’s Soul Ayurveda,
              the manufacturing team named on Daily Core’s pack. This relationship brings
              formulation, sourcing, production and packaging into the same conversation.
            </p>
          </div>

          <div className="research-ground-grid">
            {manufacturingReferences.map((reference) => (
              <article className="research-ground-card" key={reference.title}>
                <p className="mono">{reference.label}</p>
                <h3>{reference.title}</h3>
                <p>{reference.copy}</p>
                <a href={reference.href} target="_blank" rel="noreferrer">
                  View {reference.source} <span aria-hidden>↗</span>
                </a>
              </article>
            ))}
          </div>

          <div className="research-first-hand-note">
            <p className="mono">A note on first-hand knowledge</p>
            <p>
              Conversations with formulators, ingredient suppliers and the manufacturing
              floor shape how Vitora evaluates a formula. We treat that experience as a
              valuable primary source—and label it plainly—while using published evidence
              for claims that require independent support.
            </p>
          </div>
        </div>
      </section>

      <section className="section-tight research-notes-close">
        <div className="shell">
          <p className="mono">The record will keep growing.</p>
          <p>
            As Vitora develops new systems, this page will hold the references,
            manufacturing context and source notes behind them.
          </p>
          <Link className="text-link" href="/ayurveda-science">
            Return to Ayurveda + Science <span aria-hidden>→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
