import Link from "next/link";
import { ArrowRight } from "@/components/Icons";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="eyebrow">404</p>
      <h1 className="display mt-4 text-5xl sm:text-7xl">This page doesn&apos;t exist.</h1>
      <p className="mt-5 max-w-lg text-lg text-muted">The page you&apos;re looking for may have moved. Let&apos;s get you back on track.</p>
      <Link href="/" className="mt-8 inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg">
        Back to home <ArrowRight size={16} />
      </Link>
    </section>
  );
}
