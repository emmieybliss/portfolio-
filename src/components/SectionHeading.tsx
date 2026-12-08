import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  as?: "h1" | "h2";
}) {
  return (
    <div className="reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <Tag className={`display mt-3 ${Tag === "h1" ? "text-5xl sm:text-6xl" : "text-4xl sm:text-5xl"}`}>{title}</Tag>
        {description && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function PageHeader({ eyebrow, title, description }: { eyebrow: string; title: ReactNode; description?: ReactNode }) {
  return (
    <section className="relative overflow-hidden">
      <div className="grid-backdrop pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <div className="container-page relative pb-12 pt-16 sm:pb-16 sm:pt-24">
        <p className="eyebrow animate-rise">{eyebrow}</p>
        <h1 className="display mt-4 max-w-4xl animate-rise text-5xl [animation-delay:80ms] sm:text-7xl">{title}</h1>
        {description && (
          <p className="mt-6 max-w-2xl animate-rise text-lg leading-relaxed text-muted [animation-delay:160ms]">{description}</p>
        )}
      </div>
    </section>
  );
}
