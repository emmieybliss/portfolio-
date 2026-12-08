import Link from "next/link";
import { formatDate } from "@/lib/articles";
import type { Article } from "@/lib/types";
import { ArrowUpRight } from "./Icons";

export function ArticleCard({ article }: { article: Omit<Article, "html"> }) {
  return (
    <article className="reveal group relative border-t border-line py-7">
      <div className="grid gap-3 sm:grid-cols-[10rem_1fr_auto] sm:gap-8">
        <p className="text-sm text-faint">{formatDate(article.date)}</p>
        <div>
          <h3 className="text-xl font-semibold tracking-tight">
            <Link href={`/writing/${article.slug}`} className="after:absolute after:inset-0">
              {article.title}
            </Link>
          </h3>
          {article.excerpt && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{article.excerpt}</p>}
          <p className="mt-3 text-xs text-faint">
            {article.readingTime} min read{article.tags.length ? ` · ${article.tags.join(", ")}` : ""}
          </p>
        </div>
        <ArrowUpRight className="hidden text-faint transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg sm:block" />
      </div>
    </article>
  );
}
