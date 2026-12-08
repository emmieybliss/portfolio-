import type { Metadata } from "next";
import Link from "next/link";
import { Download, Mail } from "@/components/Icons";
import { PageHeader } from "@/components/SectionHeading";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "CV",
  description: `Download the CV of ${profile.name}, software engineer and technology entrepreneur.`,
  alternates: { canonical: "/cv" },
};

export default function CvPage() {
  return (
    <>
      <PageHeader eyebrow="Curriculum Vitae" title="Download my CV" />
      <section className="container-page">
        <div className="card max-w-2xl p-8 sm:p-10">
          {profile.cv.available ? (
            <>
              <p className="text-lg leading-relaxed text-muted">
                The latest version of my CV, covering my experience, projects, skills and education.
              </p>
              <a
                href={profile.cv.file}
                download={profile.cv.downloadName}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-fg transition hover:opacity-90"
              >
                <Download size={16} /> Download CV (PDF)
              </a>
            </>
          ) : (
            <>
              <p className="eyebrow">Being updated</p>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                My CV is currently being updated and will be available to download here shortly. In the meantime, feel free to
                request a copy directly.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={`mailto:${profile.email}?subject=CV%20request`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-fg transition hover:opacity-90"
                >
                  <Mail size={16} /> Request my CV
                </a>
                <Link
                  href="/experience"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-line-strong px-6 py-3 text-sm font-medium transition hover:border-fg"
                >
                  View experience
                </Link>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
