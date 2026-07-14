import { notFound } from "next/navigation";
import { articles, complianceDisclaimer } from "@/data/vitora";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((entry) => entry.slug === slug);
  if (!article) notFound();

  return (
    <article className="section">
      <div className="shell">
        <p className="eyebrow">{article.category} · {article.readingTime}</p>
        <h1 className="section-title">{article.title}</h1>
        <p className="subhead">{article.excerpt}</p>
        <div className="card">
          <p className="copy">
            This article template is ready for editorial expansion. Final long-form
            copy should preserve Vitora&apos;s compliance rules: clear language,
            no disease claims and no invented evidence.
          </p>
          <p className="placeholder-note copy">{complianceDisclaimer}</p>
        </div>
      </div>
    </article>
  );
}
