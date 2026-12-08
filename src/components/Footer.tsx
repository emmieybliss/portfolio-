import Link from "next/link";
import { profile } from "@/content/profile";
import { navItems } from "@/lib/site";
import { GitHub, LinkedIn, Mail } from "./Icons";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-line">
      <div className="container-page grid gap-12 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="text-lg font-semibold tracking-tight">{profile.name}</p>
          <p className="mt-2 text-sm text-muted">{profile.title}</p>
          <p className="mt-1 text-sm text-muted">Founder, {profile.company.name}</p>
          <div className="mt-6 flex items-center gap-2">
            <a
              href={profile.socials.github.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition hover:border-line-strong hover:text-fg"
            >
              <GitHub size={16} />
            </a>
            <a
              href={profile.socials.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition hover:border-line-strong hover:text-fg"
            >
              <LinkedIn size={16} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Send an email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition hover:border-line-strong hover:text-fg"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>
        <nav aria-label="Footer">
          <p className="eyebrow">Navigate</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
            {[...navItems, { label: "Skills", href: "/skills" }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted transition hover:text-fg">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="eyebrow">Contact</p>
          <a href={`mailto:${profile.email}`} className="link-underline mt-4 inline-block text-sm">
            {profile.email}
          </a>
          <p className="mt-2 text-sm text-muted">
            {profile.location.city}, {profile.location.region}, {profile.location.country}
          </p>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p className="italic">Designed and built with purpose.</p>
        </div>
      </div>
    </footer>
  );
}
