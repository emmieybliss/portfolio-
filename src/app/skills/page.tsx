import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader, SectionHeading } from "@/components/SectionHeading";
import { Capabilities, SkillGroups } from "@/components/Skills";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Technical skills of Emmanuel Boluwatife Oyeleye: JavaScript, Python, PHP, Node.js, Laravel, MySQL, REST APIs, third-party API and payment gateway integration, SaaS development and software architecture.",
  alternates: { canonical: "/skills" },
};

export default function SkillsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Skills"
        title={<>The toolkit behind <span className="italic text-muted">the products.</span></>}
        description="Languages, frameworks and engineering capabilities I use to design, build and integrate web applications, backend systems and SaaS platforms."
      />
      <section className="container-page">
        <SkillGroups />
      </section>
      <section className="container-page mt-24">
        <SectionHeading eyebrow="Capabilities" title="Engineering capabilities" />
        <div className="mt-10">
          <Capabilities />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
