import Image from "next/image";
import type { Project } from "@/lib/types";

/**
 * Shows the real screenshot when `project.screenshot` is set.
 * Otherwise renders a clearly-abstract, project-specific placeholder (not a fake screenshot).
 */
export function ProjectVisual({ project, priority = false, className = "" }: { project: Project; priority?: boolean; className?: string }) {
  const domain = project.url ? project.url.replace(/^https?:\/\//, "") : `${project.slug}`;

  return (
    <div className={`relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-subtle ${className}`}>
      {/* Browser chrome */}
      <div className="absolute inset-x-0 top-0 z-10 flex h-8 items-center gap-1.5 border-b border-line bg-elevated/90 px-3">
        <span className="h-2 w-2 rounded-full bg-line-strong" />
        <span className="h-2 w-2 rounded-full bg-line-strong" />
        <span className="h-2 w-2 rounded-full bg-line-strong" />
        <span className="ml-3 truncate rounded-md bg-subtle px-2 py-0.5 text-[10px] text-faint">{domain}</span>
      </div>

      {project.screenshot ? (
        <Image
          src={project.screenshot}
          alt={`${project.name} screenshot`}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 560px, 100vw"
          className="object-cover object-top pt-8"
        />
      ) : (
        <div className="absolute inset-0 pt-8" aria-hidden>
          <div
            className="absolute inset-0 opacity-[0.14]"
            style={{
              backgroundImage: `radial-gradient(circle at 20% 30%, ${project.accent}, transparent 55%), radial-gradient(circle at 85% 80%, ${project.accent}, transparent 45%)`,
            }}
          />
          <div
            className="absolute inset-0 opacity-50"
            style={{
              backgroundImage:
                "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
          <div className="relative flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
            <span
              className="flex h-14 w-14 items-center justify-center rounded-2xl text-lg font-semibold text-white shadow-lg"
              style={{ backgroundColor: project.accent }}
            >
              {project.name
                .split(/\s+/)
                .map((w) => w[0])
                .join("")
                .slice(0, 2)}
            </span>
            <span className="display text-3xl text-fg sm:text-4xl">{project.name}</span>
            <span className="text-xs uppercase tracking-[0.18em] text-faint">{project.category}</span>
          </div>
        </div>
      )}
    </div>
  );
}
