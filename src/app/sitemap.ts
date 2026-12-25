import type { MetadataRoute } from "next";
import { articles } from "@/data/articles";
import { nav, services, site } from "@/data/content";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...nav.map(([, href]) => href),
    "/links",
    ...services.map((s) => `/services/${s.slug}`),
    ...projects.map((p) => `/portfolio/${p.slug}`),
    ...articles.map((a) => `/articles/${a.slug}`),
  ].map((path) => ({ url: site + path }));
}
