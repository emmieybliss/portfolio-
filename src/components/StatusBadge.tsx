import type { ProjectStatus } from "@/lib/types";

export function StatusBadge({ status }: { status: ProjectStatus }) {
  if (status === "live") {
    return (
      <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-elevated px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-fg">
        <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden />
        Live
      </span>
    );
  }
  if (status === "discontinued") {
    return (
      <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-line px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-faint">
        <span className="h-1.5 w-1.5 rounded-full bg-faint" aria-hidden />
        Discontinued
      </span>
    );
  }
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-dashed border-line-strong px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-warning">
      <span className="h-1.5 w-1.5 rounded-full bg-warning" aria-hidden />
      In development
    </span>
  );
}
