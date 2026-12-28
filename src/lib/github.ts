import { PROJECT_OVERRIDES, type ProjectOverride } from "@/data/project-overrides";
import type { ProjectCategory, ProjectStatus, StudioProject } from "@/types/project";

const GITHUB_USERNAME = "gary-production-ft";
const GITHUB_API_BASE = "https://api.github.com";

interface GitHubRepoRaw {
  name: string;
  description: string | null;
  language: string | null;
  fork: boolean;
  archived: boolean;
  topics?: string[];
  updated_at: string;
  homepage: string | null;
  html_url: string;
  stargazers_count: number;
  parent?: {
    full_name: string;
    html_url: string;
  };
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function inferCategory(repo: GitHubRepoRaw): ProjectCategory {
  const lang = (repo.language || "").toLowerCase();
  const text = `${repo.name} ${repo.description || ""}`.toLowerCase();
  if (lang === "python" || text.includes("ai") || text.includes("ml")) {
    return "AI & Machine Learning";
  }
  if (lang === "dart" || text.includes("flutter")) {
    return "Mobile Applications";
  }
  if (repo.homepage) {
    return "SaaS & Education";
  }
  return "Experiments & Research";
}

function inferStatus(repo: GitHubRepoRaw): ProjectStatus {
  if (repo.archived) return "Learning / Archive";
  if (repo.homepage) return "Live";
  return "Active Development";
}

function buildFallbackProject(override: ProjectOverride): StudioProject {
  return {
    slug: override.slug,
    name: override.name,
    customTitle: override.customTitle,
    tagline: override.tagline,
    description: override.description,
    primaryCategory: override.primaryCategory,
    secondaryCategories: override.secondaryCategories ?? [],
    technologies: override.technologies,
    status: override.status,
    featured: Boolean(override.featured),
    coverImage: override.coverImage ?? `/api/og?title=${encodeURIComponent(override.customTitle)}`,
    screenshots: override.screenshots ?? [],
    liveUrl: override.liveUrl,
    githubUrl: `https://github.com/${GITHUB_USERNAME}/${override.name}`,
    lastUpdated: override.lastUpdated,
    problem:
      override.problem ??
      `${override.customTitle} addresses the need for a reliable, well-structured ${override.primaryCategory.toLowerCase()} solution.`,
    solution:
      override.solution ??
      `Engineered using ${override.technologies.join(", ")} with a focus on maintainability, performance, and clean architecture.`,
    features: override.features ?? [
      `Built with ${override.technologies.slice(0, 3).join(", ")}`,
      "Modular codebase with clear separation of concerns",
      override.liveUrl ? "Production deployment on Vercel" : "Open-source repository on GitHub",
    ],
    architecture:
      override.architecture ??
      `${override.technologies.join(" + ")} architecture.`,
    verifiedOutcomes: override.verifiedOutcomes ?? [
      override.liveUrl
        ? `Live deployment available at ${override.liveUrl.replace(/^https?:\/\//, "")}`
        : `Public repository maintained at github.com/${GITHUB_USERNAME}/${override.name}`,
    ],
    forkInformation: override.forkInformation ?? { isFork: false },
    stars: 0,
  };
}

function mergeRepoWithOverride(repo: GitHubRepoRaw): StudioProject {
  const override = PROJECT_OVERRIDES[repo.name];
  if (override) {
    const base = buildFallbackProject(override);
    return {
      ...base,
      description: override.description || repo.description || base.description,
      liveUrl: override.liveUrl || repo.homepage || undefined,
      githubUrl: repo.html_url,
      lastUpdated: repo.updated_at ? repo.updated_at.slice(0, 10) : base.lastUpdated,
      stars: repo.stargazers_count ?? 0,
      forkInformation: {
        isFork: Boolean(repo.fork),
        parentFullName: repo.parent?.full_name,
        parentUrl: repo.parent?.html_url,
      },
    };
  }

  const title = repo.name.replace(/[-_]+/g, " ");
  const category = inferCategory(repo);
  const status = inferStatus(repo);
  const techs = [repo.language, ...(repo.topics ?? [])].filter(Boolean) as string[];

  return {
    slug: slugify(repo.name),
    name: repo.name,
    customTitle: title,
    tagline: repo.description || `${category} repository by Gary Production.`,
    description: repo.description || `Public ${repo.language || "software"} project maintained by Gary Production.`,
    primaryCategory: category,
    secondaryCategories: [],
    technologies: techs.length > 0 ? techs : ["Software"],
    status,
    featured: false,
    coverImage: `/api/og?title=${encodeURIComponent(title)}`,
    screenshots: [],
    liveUrl: repo.homepage || undefined,
    githubUrl: repo.html_url,
    lastUpdated: repo.updated_at ? repo.updated_at.slice(0, 10) : "2026-01-01",
    problem: `Exploring ${category.toLowerCase()} engineering patterns in ${repo.name}.`,
    solution: `Implemented using ${techs.join(", ") || "modern web technologies"}.`,
    features: ["Open-source repository", "Version-controlled on GitHub"],
    architecture: `${techs.join(" / ") || "Modular"} codebase.`,
    verifiedOutcomes: [
      repo.homepage
        ? `Live at ${repo.homepage.replace(/^https?:\/\//, "")}`
        : `Publicly available on GitHub`,
    ],
    forkInformation: {
      isFork: Boolean(repo.fork),
      parentFullName: repo.parent?.full_name,
      parentUrl: repo.parent?.html_url,
    },
    stars: repo.stargazers_count ?? 0,
  };
}

export async function getAllProjects(): Promise<StudioProject[]> {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "GaryProduction-Website",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const res = await fetch(
      `${GITHUB_API_BASE}/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`,
      {
        headers,
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) {
      throw new Error(`GitHub API responded with ${res.status}`);
    }

    const repos: GitHubRepoRaw[] = await res.json();
    const mapped = repos.map(mergeRepoWithOverride);

    // Include any curated override that might not be in the API response (e.g. external case studies)
    const seenSlugs = new Set(mapped.map((p) => p.slug));
    for (const override of Object.values(PROJECT_OVERRIDES)) {
      if (!seenSlugs.has(override.slug)) {
        mapped.push(buildFallbackProject(override));
      }
    }

    return mapped.sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return b.lastUpdated.localeCompare(a.lastUpdated);
    });
  } catch {
    // Graceful fallback to static curated registry
    return Object.values(PROJECT_OVERRIDES)
      .map(buildFallbackProject)
      .sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return b.lastUpdated.localeCompare(a.lastUpdated);
      });
  }
}

export async function getFeaturedProjects(): Promise<StudioProject[]> {
  const all = await getAllProjects();
  return all.filter((p) => p.featured);
}

export async function getProjectBySlug(slug: string): Promise<StudioProject | undefined> {
  const all = await getAllProjects();
  return all.find((p) => p.slug === slug);
}
