import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { EducationCard } from "@/components/Experience";
import { ArrowRight } from "@/components/Icons";
import { Portrait } from "@/components/Portrait";
import { PageHeader } from "@/components/SectionHeading";
import { profile } from "@/content/profile";
import { liveProjects } from "@/content/projects";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Emmanuel Boluwatife Oyeleye: Nigerian software engineer, technology entrepreneur and founder of Optimistsky Technologies Limited, builder of AllBioHub Media, BlissLyng and Simvaya.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About" title={<>Engineer. Founder. <span className="italic text-muted">Product builder.</span></>} />

      <section className="container-page grid gap-14 lg:grid-cols-[1fr_1.4fr]">
        <div className="reveal lg:sticky lg:top-24 lg:self-start">
          <Portrait />
          <dl className="mt-5 divide-y divide-line rounded-2xl border border-line bg-elevated text-sm">
            {[
              ["Location", `${profile.location.city}, ${profile.location.region}, ${profile.location.country}`],
              ["Company", `${profile.company.name} (${profile.company.registration})`],
              ["Experience", `${profile.experienceYears}, independent & founder-led`],
            ].map(([k, v]) => (
              <div key={k} className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:justify-between sm:gap-6">
                <dt className="text-faint">{k}</dt>
                <dd className="font-medium sm:text-right">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <p className="reveal display text-3xl leading-snug sm:text-4xl">{profile.bio.intro}</p>
          <div className="mt-10 space-y-6 text-lg leading-relaxed text-muted">
            {profile.bio.paragraphs.map((p) => (
              <p key={p} className="reveal">
                {p}
              </p>
            ))}
          </div>

          <div className="reveal mt-12">
            <p className="eyebrow">Products built & launched</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-3">
              {liveProjects.map((p) => (
                <li key={p.slug}>
                  <Link href={`/projects/${p.slug}`} className="group flex h-full flex-col rounded-xl border border-line bg-elevated p-5 transition hover:border-line-strong">
                    <span className="font-semibold tracking-tight">{p.name}</span>
                    <span className="mt-1 text-xs text-faint">{p.category}</span>
                    <ArrowRight size={15} className="mt-4 text-muted transition group-hover:translate-x-0.5 group-hover:text-fg" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal mt-14">
            <p className="eyebrow">Professional interests</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {profile.bio.interests.map((i) => (
                <li key={i} className="rounded-full border border-line bg-elevated px-4 py-2 text-sm">
                  {i}
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal mt-14 rounded-[1.25rem] border border-line bg-elevated p-8 sm:p-10">
            <p className="eyebrow">Philosophy</p>
            <p className="display mt-5 text-4xl leading-tight sm:text-5xl">&ldquo;{profile.bio.quote}&rdquo;</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {profile.bio.philosophy.map((p, i) => (
                <li key={p} className="flex items-start gap-3 text-sm text-muted">
                  <span className="font-mono text-xs text-faint">{String(i + 1).padStart(2, "0")}</span>
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-14">
            <EducationCard />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
