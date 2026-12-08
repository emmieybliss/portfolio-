import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { GitHub, LinkedIn, Mail, MapPin } from "@/components/Icons";
import { PageHeader } from "@/components/SectionHeading";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Emmanuel Boluwatife Oyeleye about software development, product innovation, partnerships and opportunities.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const channels = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: LinkedIn, label: "LinkedIn", value: `in/${profile.socials.linkedin.handle}`, href: profile.socials.linkedin.href },
    { icon: GitHub, label: "GitHub", value: `@${profile.socials.github.handle}`, href: profile.socials.github.href },
    { icon: MapPin, label: "Location", value: `${profile.location.city}, ${profile.location.region}, ${profile.location.country}` },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Have an idea, opportunity, or project in mind?"
        description="I'm always interested in meaningful conversations around technology, software development, product innovation, partnerships, and opportunities to build something valuable."
      />
      <section className="container-page grid gap-10 lg:grid-cols-[1fr_1.5fr]">
        <ul className="grid content-start gap-3">
          {channels.map(({ icon: Icon, label, value, href }) => {
            const inner = (
              <>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-muted">
                  <Icon size={16} />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-[0.14em] text-faint">{label}</span>
                  <span className="mt-0.5 block break-all text-[15px] font-medium">{value}</span>
                </span>
              </>
            );
            return (
              <li key={label} className="reveal">
                {href ? (
                  <a
                    href={href}
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex items-center gap-4 rounded-2xl border border-line bg-elevated p-4 transition hover:border-line-strong"
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="flex items-center gap-4 rounded-2xl border border-line bg-elevated p-4">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
        <div className="reveal">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
