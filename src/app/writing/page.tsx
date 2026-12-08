import type { Metadata } from "next";
import { ArticleCard } from "@/components/ArticleCard";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/SectionHeading";
import { getArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Writing & Insights",
  description:
    "Articles, opinions and technical insights by Emmanuel Boluwatife Oyeleye on software engineering, SaaS, product development and building technology ventures in Africa.",
  alternates: { canonical: "/writing" },
};

const topics = [
  "Software engineering",
  "Building SaaS products",
  "Technology entrepreneurship",
  "Building startups in Africa",
  "Product development",
  "Lessons from launching digital products",
  "APIs & integrations",
  "Digital business",
];

export default function WritingPage() {
  const articles = getArticles();
  return (
    <>
      <PageHeader
        eyebrow="Writing"
        title={<>Insights from <span className="italic text-muted">building.</span></>}
        description="Notes, opinions and technical insights on software engineering, product development and building technology ventures."
      />
      <section className="container-page">
        {articles.length > 0 ? (
          <div className="border-b border-line">
            {articles.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        ) : (
          <div className="reveal rounded-[1.25rem] border border-dashed border-line-strong bg-elevated p-8 sm:p-12">
            <p className="eyebrow">Coming soon</p>
            <h2 className="display mt-4 text-3xl sm:text-4xl">The first articles are on the way.</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted">
              I&apos;ll be sharing lessons and perspectives from building and launching digital products. Topics I plan to write about:
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {topics.map((t) => (
                <li key={t} className="rounded-full border border-line px-4 py-2 text-sm text-muted">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
      <CtaBand />
    </>
  );
}
