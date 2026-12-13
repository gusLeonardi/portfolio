import type { MetadataRoute } from "next";
import { projectCaseStudies } from "@/data/project-case-studies";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const routes = ["", "/projetos", "/experiencias", "/contato", ...projectCaseStudies.map((project) => `/projetos/${project.slug}`)];
  return routes.map((route) => ({ url: `${baseUrl}${route}`, changeFrequency: "monthly", priority: route === "" ? 1 : .7 }));
}
