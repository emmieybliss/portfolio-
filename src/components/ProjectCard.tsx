import Link from "next/link";
import type { Project } from "@/lib/types";
import { ArrowRight, ArrowUpRight } from "./Icons";
import { ProjectVisual } from "./ProjectVisual";
import { StatusBadge } from "./StatusBadge";

export function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  return (
    <article className="reveal group card relative flex h-full flex-col overflow-hidden p-3 transition duration-300 hover:-translate-y-1 hover:border-line-strong">
      <Link href={`/projects/${project.slug}`} aria-label={`${project.name} case study`} className="block">
        <ProjectVisual project={project} priority={priority} className="transition duration-500 group-hover:scale-[1.01]" />
      </Link>
      <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
        <div className="flex items-center justify-between gap-3">
          <p className="truncate text-xs uppercase tracking-[0.14em] text-faint">{project.category}</p>
          <StatusBadge status={project.status} />
        </div>
        <h3 className="mt-3 text-xl font-semibold tracking-tight">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 focus:outline-none">
            {project.name}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.tagline}</p>
        <p className="mt-4 text-xs text-faint">{project.role.join(" · ")}</p>
        <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-sm">
          <Link href={`/projects/${project.slug}`} className="inline-flex items-center gap-1.5 font-medium text-fg">
            Case study
            <ArrowRight size={15} className="transition group-hover:translate-x-0.5" />
          </Link>
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex items-center gap-1 text-muted transition hover:text-fg"
            >
              {project.status === "live" ? "Visit site" : "View demo"}
              <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function BuildingCard({ project }: { project: Project }) {
  return (
    <article className="reveal relative overflow-hidden rounded-[1.25rem] border border-dashed border-line-strong bg-elevated">
      <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge status={project.status} />
            <span className="text-xs uppercase tracking-[0.14em] text-faint">{project.category}</span>
          </div>
          <h3 className="display mt-5 text-4xl sm:text-5xl">{project.name}</h3>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{project.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{project.description[2] ?? project.summary}</p>
          <p className="mt-5 text-xs text-faint">{project.role.join(" · ")} · Not yet publicly launched</p>
          <Link
            href={`/projects/${project.slug}`}
            className="mt-7 inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-medium transition hover:border-fg"
          >
            Read about what I&apos;m building
            <ArrowRight size={15} />
          </Link>
        </div>
        {project.screenshot ? (
          <Link href={`/projects/${project.slug}`} aria-label={`${project.name} case study`} className="block">
            <ProjectVisual project={project} />
          </Link>
        ) : (
          <ul className="grid gap-2 sm:grid-cols-2">
            {project.keyAspects.slice(0, 8).map((aspect) => (
              <li key={aspect} className="flex items-start gap-2.5 rounded-lg border border-line bg-bg px-3.5 py-3 text-sm text-muted">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: project.accent }} aria-hidden />
                {aspect}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
