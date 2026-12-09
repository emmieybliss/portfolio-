import Link from "next/link";
import { Availability } from "@/components/Availability";
import { ArticleCard } from "@/components/ArticleCard";
import { CtaBand } from "@/components/CtaBand";
import { EducationCard, ExperienceTimeline } from "@/components/Experience";
import { ArrowRight, ArrowUpRight, GitHub, LinkedIn, Mail, MapPin } from "@/components/Icons";
import { Portrait } from "@/components/Portrait";
import { BuildingCard, ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { Capabilities, SkillGroups } from "@/components/Skills";
import { profile } from "@/content/profile";
import { inDevelopmentProjects, liveProjects, otherBuilding, spotlightBuilding } from "@/content/projects";
import { getArticles } from "@/lib/articles";

export default function HomePage() {
  const articles = getArticles().slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="grid-backdrop pointer-events-none absolute inset-0" aria-hidden />
        <div className="container-page relative grid items-center gap-14 pb-20 pt-14 sm:pt-20 lg:grid-cols-[1.35fr_1fr] lg:gap-16 lg:pb-28 lg:pt-24">
          <div>
            <div className="animate-rise">
              <Availability />
            </div>
            <h1 className="display mt-8 text-[3.1rem] sm:text-7xl xl:text-[5rem]">
              {profile.hero.heading.map((line, i) => (
                <span
                  key={line}
                  className={`block animate-rise ${i === 1 ? "text-muted" : ""} ${i === 2 ? "italic" : ""}`}
                  style={{ animationDelay: `${120 + i * 110}ms` }}
                >
                  {line}
                </span>
              ))}
            </h1>
            <p className="mt-8 max-w-xl animate-rise text-lg leading-relaxed text-muted [animation-delay:480ms]">
              {profile.hero.description}
            </p>
            <p className="mt-5 max-w-xl animate-rise text-sm font-medium text-fg [animation-delay:540ms]">{profile.identifier}</p>
            <div className="mt-9 flex animate-rise flex-col gap-3 [animation-delay:620ms] sm:flex-row">
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-accent-fg shadow-soft transition hover:opacity-90"
              >
                Explore My Work <ArrowRight size={16} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line-strong px-6 py-3.5 text-sm font-medium transition hover:border-fg"
              >
                Get In Touch
              </Link>
            </div>
            <ul className="mt-10 flex animate-rise flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted [animation-delay:700ms]">
              <li className="inline-flex items-center gap-2">
                <MapPin size={16} /> {profile.location.short}
              </li>
              <li>
                <a href={profile.socials.github.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition hover:text-fg">
                  <GitHub size={16} /> GitHub
                </a>
              </li>
              <li>
                <a href={profile.socials.linkedin.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition hover:text-fg">
                  <LinkedIn size={16} /> LinkedIn
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 transition hover:text-fg">
                  <Mail size={16} /> Email
                </a>
              </li>
            </ul>
          </div>
          <div className="mx-auto w-full max-w-sm animate-rise [animation-delay:300ms] lg:max-w-none">
            <Portrait />
            <div className="mt-4 flex items-center justify-between rounded-2xl border border-line bg-elevated px-5 py-4">
              <div>
                <p className="text-xs text-faint">Founder</p>
                <p className="text-sm font-medium">{profile.company.name}</p>
              </div>
              <span className="text-xs text-faint">{profile.company.registration}</span>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS STRIP */}
      <section aria-label="Products" className="border-y border-line bg-elevated/50">
        <div className="container-page flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs uppercase tracking-[0.16em] text-faint">Products I&apos;ve built &amp; launched</p>
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-2">
            {liveProjects.map((p) => (
              <li key={p.slug}>
                <a href={p.url ?? `/projects/${p.slug}`} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 text-lg font-semibold tracking-tight text-muted transition hover:text-fg">
                  {p.name}
                  <ArrowUpRight size={14} className="opacity-0 transition group-hover:opacity-100" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="container-page mt-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div className="reveal">
            <p className="eyebrow">About</p>
            <h2 className="display mt-3 text-4xl sm:text-5xl">An engineer who builds, ships and operates real products.</h2>
          </div>
          <div className="reveal">
            <p className="text-lg leading-relaxed text-fg">{profile.bio.intro}</p>
            <p className="mt-5 leading-relaxed text-muted">{profile.bio.paragraphs[0]}</p>
            <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
              {[
                ["Experience", profile.experienceYears],
                ["Live products", String(liveProjects.length)],
                ["Based in", profile.location.short],
              ].map(([k, v]) => (
                <div key={k} className="bg-elevated p-5">
                  <dt className="text-xs uppercase tracking-[0.14em] text-faint">{k}</dt>
                  <dd className="mt-2 text-lg font-semibold tracking-tight">{v}</dd>
                </div>
              ))}
            </dl>
            <Link href="/about" className="mt-8 inline-flex items-center gap-2 text-sm font-medium">
              <span className="link-underline">More about me</span> <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="container-page mt-32" id="work">
        <SectionHeading
          eyebrow="Selected work"
          title="Products I've built and launched"
          description="Live platforms across digital media, SaaS and travel technology, each conceived, built and grown from the ground up."
          action={
            <Link href="/projects" className="reveal inline-flex shrink-0 items-center gap-2 text-sm font-medium">
              <span className="link-underline">All projects</span> <ArrowRight size={15} />
            </Link>
          }
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {liveProjects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} priority={i === 0} />
          ))}
        </div>
      </section>

      {/* CURRENTLY BUILDING */}
      {inDevelopmentProjects.length > 0 && (
        <section className="container-page mt-24">
          <div className="reveal mb-8 flex items-center gap-4">
            <p className="eyebrow">Currently Building</p>
            <span className="h-px flex-1 bg-line" aria-hidden />
          </div>
          <div className="grid gap-6">
            {spotlightBuilding.map((p) => (
              <BuildingCard key={p.slug} project={p} />
            ))}
          </div>
          {otherBuilding.length > 0 && (
            <>
              <h3 className="reveal mt-16 text-sm font-medium text-muted">Also in progress</h3>
              <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {otherBuilding.slice(0, 3).map((p) => (
                  <ProjectCard key={p.slug} project={p} />
                ))}
              </div>
              {otherBuilding.length > 3 && (
                <Link href="/projects" className="reveal mt-8 inline-flex items-center gap-2 text-sm font-medium">
                  <span className="link-underline">See all {otherBuilding.length} projects in progress</span> <ArrowRight size={15} />
                </Link>
              )}
            </>
          )}
        </section>
      )}

      {/* PHILOSOPHY */}
      <section className="container-page mt-32">
        <figure className="reveal mx-auto max-w-4xl text-center">
          <blockquote className="display text-4xl leading-tight sm:text-6xl">&ldquo;{profile.bio.quote}&rdquo;</blockquote>
          <figcaption className="mt-6 text-sm text-muted">{profile.name}</figcaption>
        </figure>
      </section>

      {/* SKILLS */}
      <section className="container-page mt-32">
        <SectionHeading
          eyebrow="Expertise"
          title="Technical skills"
          description="The languages, frameworks and tools I use to design, build and integrate digital products."
          action={
            <Link href="/skills" className="reveal inline-flex shrink-0 items-center gap-2 text-sm font-medium">
              <span className="link-underline">All skills</span> <ArrowRight size={15} />
            </Link>
          }
        />
        <div className="mt-12">
          <SkillGroups />
        </div>
        <div className="mt-6">
          <Capabilities />
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="container-page mt-32">
        <SectionHeading eyebrow="Experience" title="Building, leading and supporting technology" />
        <div className="mt-12">
          <ExperienceTimeline />
        </div>
        <div className="mt-12">
          <EducationCard />
        </div>
      </section>

      {/* WRITING */}
      {articles.length > 0 && (
        <section className="container-page mt-32">
          <SectionHeading
            eyebrow="Writing"
            title="Insights & notes"
            action={
              <Link href="/writing" className="reveal inline-flex shrink-0 items-center gap-2 text-sm font-medium">
                <span className="link-underline">All writing</span> <ArrowRight size={15} />
              </Link>
            }
          />
          <div className="mt-10 border-b border-line">
            {articles.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
