import Link from "next/link";
import { articles } from "@/data/vitora";
import { Reveal, SplitWords } from "@/components/motion";

export default function JournalPage() {
  return (
    <section className="section">
      <div className="shell">
        <Reveal effect="fade">
          <p className="eyebrow">Journal</p>
        </Reveal>
        <Reveal effect="mask" delay={80}>
          <h1 className="section-title">
            <SplitWords text="Vitality, made clearer." />
          </h1>
        </Reveal>
        <Reveal effect="none">
          <div className="journal-grid stagger">
            {articles.map((article) => (
              <Link
                className="journal-card"
                href={`/journal/${article.slug}`}
                key={article.slug}
              >
                <p className="mono">
                  {article.category} · {article.readingTime}
                </p>
                <h2>{article.title}</h2>
                <p className="copy">{article.excerpt}</p>
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
