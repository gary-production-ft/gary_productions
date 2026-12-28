import type { MetadataRoute } from "next";
import { getAllProjects } from "@/lib/github";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://garyproduction.dev";
  const projects = await getAllProjects();

  const staticRoutes = ["", "/work", "/services", "/lab", "/studio", "/contact"].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
    })
  );

  const projectRoutes = projects.map((p) => ({
    url: `${baseUrl}/work/${p.slug}`,
    lastModified: new Date(p.lastUpdated),
  }));

  return [...staticRoutes, ...projectRoutes];
}
