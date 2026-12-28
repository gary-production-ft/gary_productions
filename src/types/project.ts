export type ProjectCategory =
  | "AI & Machine Learning"
  | "SaaS & Education"
  | "Mobile Applications"
  | "Business & Commerce"
  | "Community & Creative"
  | "Developer Tools"
  | "Experiments & Research";

export type ProjectStatus =
  | "Live"
  | "Active Development"
  | "Prototype"
  | "Concept"
  | "Research"
  | "Learning / Archive";

export interface ForkInformation {
  isFork: boolean;
  parentFullName?: string;
  parentUrl?: string;
}

export interface StudioProject {
  slug: string;
  name: string;
  customTitle: string;
  tagline: string;
  description: string;
  primaryCategory: ProjectCategory;
  secondaryCategories: ProjectCategory[];
  technologies: string[];
  status: ProjectStatus;
  featured: boolean;
  coverImage: string;
  screenshots: string[];
  liveUrl?: string;
  githubUrl?: string;
  lastUpdated: string;
  problem: string;
  solution: string;
  features: string[];
  architecture: string;
  verifiedOutcomes: string[];
  forkInformation: ForkInformation;
  readmeExcerpt?: string;
  stars?: number;
}
