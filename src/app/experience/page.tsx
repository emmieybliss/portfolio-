import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { EducationCard, ExperienceTimeline } from "@/components/Experience";
import { PageHeader, SectionHeading } from "@/components/SectionHeading";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional experience of Emmanuel Boluwatife Oyeleye: founder of Optimistsky Technologies Limited (RC 10027103), with 3–5 years of founder-led product development and independent software engineering.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Experience"
        title={<>Building and operating <span className="italic text-muted">real products.</span></>}
        description={`${profile.experienceYears} of founder-led product development and independent software engineering, from idea and architecture to launch and growth.`}
      />
      <section className="container-page">
        <ExperienceTimeline />
      </section>
      <section className="container-page mt-28">
        <SectionHeading eyebrow="Education" title="Academic background" />
        <div className="mt-10">
          <EducationCard />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
