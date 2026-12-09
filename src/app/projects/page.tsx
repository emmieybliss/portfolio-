import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { BuildingCard, ProjectCard } from "@/components/ProjectCard";
import { PageHeader } from "@/components/SectionHeading";
import { discontinuedProjects, inDevelopmentProjects, liveProjects, otherBuilding, spotlightBuilding } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Digital products built and launched by Emmanuel Boluwatife Oyeleye: AllBioHub Media, BlissLyng and Simvaya, plus AtlasNigeria, currently in development.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title={<>Products, <span className="italic text-muted">not prototypes.</span></>}
        description="Each of these is a real product I conceived, built and continue to grow, spanning digital media, SaaS and travel technology."
      />
      <section className="container-page">
        <div className="reveal mb-8 flex items-center gap-4">
          <p className="eyebrow">Live products</p>
          <span className="h-px flex-1 bg-line" aria-hidden />
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {liveProjects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} priority={i < 2} />
          ))}
        </div>
      </section>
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
                {otherBuilding.map((p) => (
                  <ProjectCard key={p.slug} project={p} />
                ))}
              </div>
            </>
          )}
        </section>
      )}
      {discontinuedProjects.length > 0 && (
        <section className="container-page mt-24">
          <div className="reveal mb-8 flex items-center gap-4">
            <p className="eyebrow">Past projects</p>
            <span className="h-px flex-1 bg-line" aria-hidden />
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {discontinuedProjects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
