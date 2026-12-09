import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { EducationCard, ExperienceTimeline } from "@/components/Experience";
import { PageHeader, SectionHeading } from "@/components/SectionHeading";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional experience of Emmanuel Boluwatife Oyeleye: Founder & CTO of BlissLyng and BlissNova Technologies, founder of Optimistsky Technologies Limited, and ICT Officer with the Nigeria Police Force since 2018.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Experience"
        title={<>Building and operating <span className="italic text-muted">real products.</span></>}
        description={`${profile.experienceYears} building software and running technology, from founding SaaS companies and shipping products to enterprise ICT support.`}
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
