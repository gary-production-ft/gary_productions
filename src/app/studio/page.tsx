import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "About Gary Production — an independent technology and digital product studio focused on precision engineering and editorial craft.",
};

export default function StudioPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#FFFFFF]">
        About Gary Production
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-syne)] text-4xl font-extrabold tracking-tight text-[#FFFFFF] uppercase sm:text-5xl">
        Engineering Meets Editorial Craft
      </h1>
      <p className="mt-6 text-lg leading-relaxed text-[#C7C9CC]">
        Gary Production is an independent technology and digital product studio
        founded by Om Pawar. We build custom web applications, AI/ML systems,
        Flutter mobile apps, and interactive digital experiences.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="border border-[#C7C9CC/25] bg-[#0A0A0A] p-6">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#FFFFFF]">
            Principles
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-[#FFFFFF]">
            <li>• Ship real, maintainable software — never bloated templates.</li>
            <li>• Respect performance budgets, accessibility, and clean architecture.</li>
            <li>• Pair technical rigor with distinctive visual identity.</li>
          </ul>
        </div>
        <div className="border border-[#C7C9CC/25] bg-[#0A0A0A] p-6">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#FFFFFF]">
            Core Stack
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#C7C9CC]">
            TypeScript, Next.js, React, Tailwind CSS, Three.js, Python
            (Scikit-Learn / Pandas), Dart &amp; Flutter, Node.js, and Vercel
            Edge Infrastructure.
          </p>
        </div>
      </div>

      <div className="mt-12 flex flex-wrap gap-4">
        <Link
          href="/work"
          className="inline-flex min-h-[48px] items-center gap-2 bg-[#FFFFFF] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#000000]"
        >
          Explore Work <ArrowUpRight className="h-4 w-4" />
        </Link>
        <Link
          href="/contact"
          className="inline-flex min-h-[48px] items-center gap-2 border border-[#C7C9CC/25] bg-[#0A0A0A] px-6 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#FFFFFF] hover:border-[#FFFFFF]"
        >
          Contact Studio
        </Link>
      </div>
    </section>
  );
}
