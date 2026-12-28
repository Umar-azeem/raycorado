import type { MetadataRoute } from "next";
import { loanPrograms } from "@/app/data/loanPrograms";
import { LANGS, localizePath } from "@/lib/i18n/config";
import { languageAlternates, siteConfig } from "@/lib/site";

// The home page is listed without a trailing slash
const absolute = (path: string) => `${siteConfig.url}${path === "/" ? "" : path}`;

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
  return LANGS.flatMap((lang) =>
    pages.map((path) => ({
      url: absolute(localizePath(path, lang)),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : path.startsWith("/loan-programs/") ? 0.7 : 0.8,
      alternates: {
        languages: Object.fromEntries(
          Object.entries(languageAlternates(path)).map(([l, p]) => [l, absolute(p)]),
        ),
      },
    })),
  );
}
