import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ExternalLink, Code2 } from "lucide-react";
import { getAllProjects, getProjectBySlug } from "@/lib/github";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.customTitle,
    description: project.tagline,
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const [project, allProjects] = await Promise.all([
    getProjectBySlug(slug),
    getAllProjects(),
  ]);

  if (!project) notFound();

  const currentIndex = allProjects.findIndex((p) => p.slug === project.slug);
  const nextProject =
    allProjects[(currentIndex + 1) % allProjects.length] ?? allProjects[0];

  return (
    <article className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <Link
        href="/work"
        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#9CA3AF] hover:text-[#C8FF00]"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Work Archive
      </Link>

      {/* 1. Project Hero & Identity */}
      <header className="mt-8 border-b border-[#22252B] pb-10">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.14em]">
          <span className="border border-[#C8FF00] bg-[#C8FF00]/10 px-2.5 py-1 text-[#C8FF00]">
            {project.primaryCategory}
          </span>
          <span className="border border-[#22252B] bg-[#131519] px-2.5 py-1 text-[#9CA3AF]">
            Status: {project.status}
          </span>
          <span className="text-[#9CA3AF]">Updated: {project.lastUpdated}</span>
        </div>

        <h1 className="mt-6 font-[family-name:var(--font-syne)] text-4xl font-extrabold tracking-tight text-[#F4F3EF] uppercase sm:text-5xl">
          {project.customTitle}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-[#9CA3AF]">
          {project.tagline}
        </p>

        {/* 10. GitHub & Live Links */}
        <div className="mt-8 flex flex-wrap gap-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 bg-[#C8FF00] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0C0E]"
            >
              Visit Live Product <ExternalLink className="h-4 w-4" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#22252B] bg-[#131519] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#F4F3EF] hover:border-[#C8FF00]"
            >
              <Code2 className="h-4 w-4" /> View Repository
            </a>
          )}
        </div>
      </header>

      {/* 2. Overview, 3. Problem, 4. Solution */}
      <div className="grid gap-8 border-b border-[#22252B] py-12 md:grid-cols-3">
        <div>
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#C8FF00]">
            01 // Overview
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#F4F3EF]">
            {project.description}
          </p>
        </div>
        <div>
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#C8FF00]">
            02 // Problem Statement
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
            {project.problem}
          </p>
        </div>
        <div>
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#C8FF00]">
            03 // Engineered Solution
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
            {project.solution}
          </p>
        </div>
      </div>

      {/* 5. Important Features & 7. Technical Architecture */}
      <div className="grid gap-8 border-b border-[#22252B] py-12 md:grid-cols-2">
        <div className="border border-[#22252B] bg-[#131519] p-6">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#C8FF00]">
            04 // Key Features
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#F4F3EF]">
            {project.features.map((f) => (
              <li key={f} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#C8FF00]" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border border-[#22252B] bg-[#131519] p-6">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#C8FF00]">
            05 // Technical Architecture
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#9CA3AF]">
            {project.architecture}
          </p>

          {/* 8. Technologies Used */}
          <h3 className="mt-6 font-mono text-xs uppercase tracking-[0.14em] text-[#F4F3EF]">
            Technologies
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="border border-[#22252B] bg-[#0B0C0E] px-2.5 py-1 font-mono text-xs text-[#9CA3AF]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 9. Verified Outcomes */}
      <section className="border-b border-[#22252B] py-12">
        <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#C8FF00]">
          06 // Verified Status &amp; Outcomes
        </h2>
        <ul className="mt-4 space-y-2 text-sm text-[#F4F3EF]">
          {project.verifiedOutcomes.map((outcome) => (
            <li key={outcome} className="border border-[#22252B] bg-[#131519] px-4 py-3">
              {outcome}
            </li>
          ))}
        </ul>
      </section>

      {/* 11. Next-Project Navigation & 12. Contact CTA */}
      <footer className="flex flex-col justify-between gap-6 pt-12 sm:flex-row sm:items-center">
        <Link
          href={`/work/${nextProject.slug}`}
          className="group border border-[#22252B] bg-[#131519] p-5 transition-colors hover:border-[#C8FF00]"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9CA3AF]">
            Next Project
          </span>
          <div className="mt-1 flex items-center gap-2 font-[family-name:var(--font-syne)] text-lg font-bold text-[#F4F3EF] group-hover:text-[#C8FF00]">
            {nextProject.customTitle}
            <ArrowRight className="h-4 w-4" />
          </div>
        </Link>

        <Link
          href="/contact"
          className="inline-flex min-h-[48px] items-center justify-center bg-[#C8FF00] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0C0E]"
        >
          Start a Similar Project
        </Link>
      </footer>
    </article>
  );
}
