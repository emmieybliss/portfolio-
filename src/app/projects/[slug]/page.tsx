import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { ProjectVisual } from "@/components/ProjectVisual";
import { StatusBadge } from "@/components/StatusBadge";
import { profile } from "@/content/profile";
import { getProject, projects } from "@/content/projects";
import { absoluteUrl } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const title = `${project.name} — Case Study`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title, description: project.summary, url: `/projects/${project.slug}`, type: "article" },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": project.status === "live" ? "WebSite" : "CreativeWork",
    name: project.name,
    description: project.summary,
    ...(project.url ? { url: project.url } : {}),
    creator: { "@type": "Person", name: profile.name, url: absoluteUrl("/") },
    ...(project.status === "in-development" ? { creativeWorkStatus: "In development" } : {}),
    ...(project.status === "discontinued" ? { creativeWorkStatus: "Discontinued" } : {}),
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <article>
        <header className="container-page pt-10 sm:pt-14">
          <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-fg">
            <ArrowLeft size={15} /> All projects
          </Link>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <StatusBadge status={project.status} />
            <span className="text-xs uppercase tracking-[0.14em] text-faint">{project.category}</span>
          </div>
          <h1 className="display mt-5 animate-rise text-5xl sm:text-7xl">{project.name}</h1>
          <p className="mt-5 max-w-3xl animate-rise text-xl leading-relaxed text-muted [animation-delay:100ms]">{project.tagline}</p>

          <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            <div className="bg-elevated p-5">
              <dt className="text-xs uppercase tracking-[0.14em] text-faint">Role</dt>
              <dd className="mt-2 text-sm font-medium">{project.role.join(" / ")}</dd>
            </div>
            <div className="bg-elevated p-5">
              <dt className="text-xs uppercase tracking-[0.14em] text-faint">Category</dt>
              <dd className="mt-2 text-sm font-medium">{project.category}</dd>
            </div>
            <div className="bg-elevated p-5">
              <dt className="text-xs uppercase tracking-[0.14em] text-faint">Status</dt>
              <dd className="mt-2 text-sm font-medium">{project.status === "live" ? "Live" : project.status === "discontinued" ? "Discontinued" : "Currently in development"}</dd>
            </div>
            <div className="bg-elevated p-5">
              <dt className="text-xs uppercase tracking-[0.14em] text-faint">Website</dt>
              <dd className="mt-2 text-sm font-medium">
                {project.url ? (
                  <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-accent">
                    {project.url.replace(/^https?:\/\//, "")} <ArrowUpRight size={13} />
                  </a>
                ) : project.status === "discontinued" ? (
                  "No longer online"
                ) : (
                  "Not yet publicly launched"
                )}
              </dd>
            </div>
          </dl>
        </header>

        <div className="container-page mt-10">
          <div className="card p-2 sm:p-3">
            <ProjectVisual project={project} priority />
          </div>
        </div>

        <div className="container-page mt-20 grid gap-14 lg:grid-cols-[1fr_18rem]">
          <div className="max-w-3xl">
            <section className="reveal">
              <p className="eyebrow">Overview</p>
              <div className="mt-5 space-y-5 text-lg leading-relaxed text-fg">
                {project.description.map((d) => (
                  <p key={d}>{d}</p>
                ))}
              </div>
            </section>

            {project.caseStudy.map((section) => (
              <section key={section.heading} className="reveal mt-14">
                <h2 className="text-2xl font-semibold tracking-tight">{section.heading}</h2>
                {section.body?.map((b) => (
                  <p key={b} className="mt-4 leading-relaxed text-muted">
                    {b}
                  </p>
                ))}
                {section.list && (
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {section.list.map((l) => (
                      <li key={l} className="flex items-start gap-3 rounded-lg border border-line bg-elevated px-4 py-3 text-sm">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: project.accent }} aria-hidden />
                        {l}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
            <div className="reveal">
              <p className="eyebrow">{project.status === "in-development" ? "My role" : "My contribution"}</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {project.contributions.map((c) => (
                  <li key={c} className="flex gap-2.5 text-muted">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div className="reveal">
              <p className="eyebrow">{project.status === "in-development" ? "Planned capabilities" : "Key aspects"}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.keyAspects.map((k) => (
                  <li key={k} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                    {k}
                  </li>
                ))}
              </ul>
            </div>
            {project.technologies.length > 0 && (
              <div className="reveal">
                <p className="eyebrow">Technologies & integrations</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((t) => (
                    <li key={t} className="rounded-full bg-subtle px-3 py-1 text-xs font-medium">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="reveal flex items-center justify-center gap-2 rounded-full bg-fg px-5 py-3 text-sm font-medium text-bg transition hover:opacity-90"
              >
                Visit {project.name} <ArrowUpRight size={15} />
              </a>
            )}
          </aside>
        </div>

        {next && next.slug !== project.slug && (
          <div className="container-page mt-24">
            <Link href={`/projects/${next.slug}`} className="reveal group flex items-center justify-between gap-6 border-y border-line py-10">
              <div>
                <p className="eyebrow">Next project</p>
                <p className="display mt-2 text-4xl sm:text-5xl">{next.name}</p>
              </div>
              <ArrowRight size={28} className="shrink-0 text-muted transition group-hover:translate-x-1 group-hover:text-fg" />
            </Link>
          </div>
        )}
      </article>
      <CtaBand />
    </>
  );
}
