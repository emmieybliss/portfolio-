import Link from "next/link";
import { profile } from "@/content/profile";
import { ArrowRight, Mail } from "./Icons";

export function CtaBand() {
  return (
    <section className="container-page mt-28">
      <div className="reveal relative overflow-hidden rounded-[1.75rem] bg-[#070b14] px-6 py-14 text-white sm:px-14 sm:py-20 dark:border dark:border-line">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse 60% 80% at 100% 0%, black, transparent 70%)",
          }}
          aria-hidden
        />
        <div className="relative max-w-3xl">
          <p className="text-xs uppercase tracking-[0.16em] text-white/60">Let&apos;s talk</p>
          <h2 className="display mt-4 text-4xl sm:text-6xl">Have an idea, opportunity, or project in mind?</h2>
          <p className="mt-5 max-w-2xl text-white/70 sm:text-lg">
            I&apos;m always interested in meaningful conversations around technology, software development, product innovation,
            partnerships, and opportunities to build something valuable.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-[#070b14] transition hover:bg-white/90"
            >
              Get In Touch <ArrowRight size={16} />
            </Link>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white transition hover:border-white/50"
            >
              <Mail size={16} /> {profile.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
