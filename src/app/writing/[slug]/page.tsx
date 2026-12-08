import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { profile } from "@/content/profile";
import { formatDate, getArticle, getArticles } from "@/lib/articles";
import { absoluteUrl } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  const articles = getArticles();
  // Next.js requires at least one param for static export of a dynamic route; a placeholder 404s.
  return articles.length ? articles.map((a) => ({ slug: a.slug })) : [{ slug: "_" }];
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/writing/${article.slug}` },
    openGraph: { type: "article", title: article.title, description: article.excerpt, publishedTime: article.date, authors: [profile.name] },
  };
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <article className="container-page max-w-3xl pt-10 sm:pt-14">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: article.title,
          description: article.excerpt,
          datePublished: article.date,
          author: { "@type": "Person", name: profile.name, url: absoluteUrl("/") },
          mainEntityOfPage: absoluteUrl(`/writing/${article.slug}`),
        }}
      />
      <Link href="/writing" className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-fg">
        <ArrowLeft size={15} /> All writing
      </Link>
      <header className="mt-10">
        <p className="text-sm text-faint">
          {formatDate(article.date)} · {article.readingTime} min read
        </p>
        <h1 className="display mt-4 text-4xl sm:text-6xl">{article.title}</h1>
        {article.excerpt && <p className="mt-5 text-xl leading-relaxed text-muted">{article.excerpt}</p>}
      </header>
      <div className="prose-article mt-12 border-t border-line pt-10" dangerouslySetInnerHTML={{ __html: article.html }} />
      <footer className="mt-16 flex items-center gap-4 border-t border-line pt-8">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-fg text-xs font-semibold text-bg">{profile.initials}</span>
        <div>
          <p className="text-sm font-semibold">{profile.name}</p>
          <p className="text-xs text-muted">{profile.title}</p>
        </div>
      </footer>
    </article>
  );
}
