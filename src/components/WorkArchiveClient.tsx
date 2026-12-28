"use client";

import { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, ArrowUpRight, ExternalLink, X } from "lucide-react";
import type { ProjectCategory, ProjectStatus, StudioProject } from "@/types/project";
import { PROJECT_CATEGORIES } from "@/data/project-overrides";

interface Props {
  projects: StudioProject[];
}

const STATUS_OPTIONS: Array<ProjectStatus | "All"> = [
  "All",
  "Live",
  "Active Development",
  "Prototype",
  "Concept",
  "Research",
  "Learning / Archive",
];

export function WorkArchiveClient({ projects }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [category, setCategory] = useState<ProjectCategory | "All">(
    (searchParams.get("category") as ProjectCategory | "All") ?? "All"
  );
  const [tech, setTech] = useState(searchParams.get("tech") ?? "All");
  const [status, setStatus] = useState<ProjectStatus | "All">(
    (searchParams.get("status") as ProjectStatus | "All") ?? "All"
  );
  const [visibleCount, setVisibleCount] = useState(12);

  const allTechs = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.technologies.forEach((t) => set.add(t)));
    return ["All", ...Array.from(set).sort()];
  }, [projects]);

  // Sync URL params
  useEffect(() => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (category !== "All") params.set("category", category);
    if (tech !== "All") params.set("tech", tech);
    if (status !== "All") params.set("status", status);
    const qs = params.toString();
    router.replace(qs ? `/work?${qs}` : "/work", { scroll: false });
  }, [query, category, tech, status, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesQuery =
        !q ||
        p.customTitle.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q));

      const matchesCategory =
        category === "All" ||
        p.primaryCategory === category ||
        p.secondaryCategories.includes(category);

      const matchesTech = tech === "All" || p.technologies.includes(tech);
      const matchesStatus = status === "All" || p.status === status;

      return matchesQuery && matchesCategory && matchesTech && matchesStatus;
    });
  }, [projects, query, category, tech, status]);

  const resetFilters = () => {
    setQuery("");
    setCategory("All");
    setTech("All");
    setStatus("All");
  };

  return (
    <div className="space-y-8">
      {/* Search & Filter Controls */}
      <div className="space-y-4 border border-[#C7C9CC/25] bg-[#0A0A0A] p-5">
        <div className="grid gap-4 md:grid-cols-12">
          <div className="relative md:col-span-6">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#C7C9CC]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects, technologies, or keywords..."
              aria-label="Search projects"
              className="min-h-[44px] w-full border border-[#C7C9CC/25] bg-[#000000] pr-4 pl-10 text-sm text-[#FFFFFF] placeholder:text-[#C7C9CC] focus:border-[#FFFFFF] focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={tech}
              onChange={(e) => setTech(e.target.value)}
              aria-label="Filter by technology"
              className="min-h-[44px] w-full border border-[#C7C9CC/25] bg-[#000000] px-3 text-sm text-[#FFFFFF] focus:border-[#FFFFFF] focus:outline-none"
            >
              {allTechs.map((t) => (
                <option key={t} value={t}>
                  {t === "All" ? "All Technologies" : t}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as ProjectStatus | "All")}
              aria-label="Filter by status"
              className="min-h-[44px] w-full border border-[#C7C9CC/25] bg-[#000000] px-3 text-sm text-[#FFFFFF] focus:border-[#FFFFFF] focus:outline-none"
            >
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s === "All" ? "All Statuses" : s}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Pills + Orbit Droplet Anchor */}
        <div className="flex flex-wrap items-center gap-2">
          <div
            data-orbit-anchor
            data-orbit-key="work"
            data-orbit-tint="#D4D4D8"
            aria-hidden="true"
            className="mr-1 h-8 w-8 shrink-0"
          />
          {(["All", ...PROJECT_CATEGORIES] as const).map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`min-h-[38px] border px-3 py-1.5 font-mono text-xs uppercase tracking-[0.1em] transition-colors ${
                  active
                    ? "border-[#FFFFFF] bg-[#FFFFFF] font-semibold text-[#000000]"
                    : "border-[#C7C9CC/25] bg-[#000000] text-[#C7C9CC] hover:border-[#C7C9CC] hover:text-[#FFFFFF]"
                }`}
              >
                {cat === "All" ? "All Projects" : cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between font-mono text-xs text-[#C7C9CC]">
        <span>
          Showing {Math.min(visibleCount, filtered.length)} of {filtered.length} projects
        </span>
        {(query || category !== "All" || tech !== "All" || status !== "All") && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 text-[#FFFFFF] hover:underline"
          >
            <X className="h-3.5 w-3.5" /> Reset Filters
          </button>
        )}
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="border border-[#C7C9CC/25] bg-[#0A0A0A] p-12 text-center">
          <p className="font-[family-name:var(--font-syne)] text-xl font-bold text-[#FFFFFF]">
            No matching projects found
          </p>
          <p className="mt-2 text-sm text-[#C7C9CC]">
            Try clearing your search query or adjusting the category and technology filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 min-h-[44px] border border-[#FFFFFF] bg-[#FFFFFF] px-5 py-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#000000]"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.slice(0, visibleCount).map((project) => (
              <article
                key={project.slug}
                className="group flex flex-col justify-between border border-[#C7C9CC/25] bg-[#0A0A0A] p-6 transition-colors hover:border-[#FFFFFF]"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em]">
                    <span className="text-[#FFFFFF]">{project.primaryCategory}</span>
                    <span className="text-[#C7C9CC]">{project.status}</span>
                  </div>
                  <Link href={`/work/${project.slug}`} className="mt-3 block">
                    <h2 className="font-[family-name:var(--font-syne)] text-xl font-bold text-[#FFFFFF] group-hover:text-[#FFFFFF]">
                      {project.customTitle}
                    </h2>
                  </Link>
                  <p className="mt-2 text-sm leading-relaxed text-[#C7C9CC]">
                    {project.tagline}
                  </p>
                </div>

                <div className="mt-6 space-y-4 border-t border-[#C7C9CC/25] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="border border-[#C7C9CC/25] bg-[#000000] px-2 py-0.5 font-mono text-[10px] text-[#C7C9CC]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <Link
                      href={`/work/${project.slug}`}
                      className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.12em] text-[#FFFFFF] hover:text-[#FFFFFF]"
                    >
                      Case Study <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-[#C7C9CC] hover:text-[#FFFFFF]"
                      >
                        Live <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {visibleCount < filtered.length && (
            <div className="flex justify-center pt-4">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + 12)}
                className="min-h-[44px] border border-[#C7C9CC/25] bg-[#0A0A0A] px-6 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#FFFFFF] hover:border-[#FFFFFF]"
              >
                Load More Projects ({filtered.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
