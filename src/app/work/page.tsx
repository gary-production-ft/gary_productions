import { Suspense } from "react";
import type { Metadata } from "next";
import { getAllProjects } from "@/lib/github";
import { WorkArchiveClient } from "@/components/WorkArchiveClient";

export const metadata: Metadata = {
  title: "Work Archive",
  description:
    "Complete searchable archive of Gary Production projects, client work, AI/ML systems, Flutter mobile apps, and open-source repositories.",
};

export default async function WorkPage() {
  const projects = await getAllProjects();

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#FFFFFF]">
          Complete Project Library
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-syne)] text-4xl font-extrabold tracking-tight text-[#FFFFFF] uppercase sm:text-5xl">
          Work Archive
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#C7C9CC]">
          Every public repository from{" "}
          <span className="font-mono text-[#FFFFFF]">gary-production-ft</span>{" "}
          alongside curated client engagements, synchronized server-side.
        </p>
      </div>

      <div className="mt-10">
        <Suspense
          fallback={
            <div className="border border-[#C7C9CC/25] bg-[#0A0A0A] p-12 text-center font-mono text-xs text-[#C7C9CC]">
              Loading project archive...
            </div>
          }
        >
          <WorkArchiveClient projects={projects} />
        </Suspense>
      </div>
    </section>
  );
}
