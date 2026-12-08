import Image from "next/image";
import { profile } from "@/content/profile";

/** Shows the real portrait when profile.portrait is set; otherwise an elegant monogram placeholder. */
export function Portrait({ className = "" }: { className?: string }) {
  return (
    <div className={`relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] border border-line bg-subtle ${className}`}>
      {profile.portrait ? (
        <Image
          src={profile.portrait}
          alt={`Portrait of ${profile.name}`}
          fill
          priority
          sizes="(min-width: 1024px) 420px, 80vw"
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-0" aria-label={`${profile.name} — portrait coming soon`} role="img">
          <div className="grid-backdrop absolute inset-0 opacity-70 [mask-image:none]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,var(--accent-soft),transparent_65%)]" />
          <div className="relative flex h-full flex-col items-center justify-center">
            <span className="display text-[7rem] leading-none text-fg/90 sm:text-[8.5rem]">{profile.initials}</span>
            <span className="mt-4 h-px w-12 bg-accent" />
            <span className="mt-4 text-[11px] uppercase tracking-[0.24em] text-faint">{profile.shortName}</span>
          </div>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 rounded-[1.5rem] ring-1 ring-inset ring-black/5 dark:ring-white/5" />
    </div>
  );
}
