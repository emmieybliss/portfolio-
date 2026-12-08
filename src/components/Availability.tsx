import { profile } from "@/content/profile";

export function Availability() {
  if (!profile.availability.show) return null;
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-elevated/70 px-3 py-1.5 text-xs text-muted backdrop-blur">
      <span className="pulse-dot h-2 w-2 rounded-full bg-success" aria-hidden />
      {profile.availability.label}
    </span>
  );
}
