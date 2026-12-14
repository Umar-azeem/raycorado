import type { MetadataRoute } from "next";
import { loanPrograms } from "@/app/data/loanPrograms";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "/",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms-of-use",
    "/disclosures",
    "/loan-programs",
    ...loanPrograms.filter((p) => p.active).map((p) => `/loan-programs/${p.slug}`),
  ];
  return pages.map((path) => ({
    url: `${siteConfig.url}${path === "/" ? "" : path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : path.startsWith("/loan-programs/") ? 0.7 : 0.8,
  }));
}
