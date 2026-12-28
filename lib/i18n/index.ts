import { DEFAULT_LANG, isLang, type Lang } from "./config";
import { en, type Dictionary } from "./en";
import { es } from "./es";
import { pageMeta } from "@/lib/site";

export type { Dictionary };
export * from "./config";

const dictionaries: Record<Lang, Dictionary> = { en, es };

// Server components call this. Client components receive the part they need as
// a prop, so a visitor never downloads the other language's text.
export const getDictionary = (lang: Lang): Dictionary => dictionaries[lang];

/** Route params → language and its text. */
export async function pageLang(params: Promise<{ lang: string }>) {
  const { lang: raw } = await params;
  const lang: Lang = isLang(raw) ? raw : DEFAULT_LANG;
  return { lang, t: getDictionary(lang) };
}

/** generateMetadata for a page whose text is in the dictionary's `meta`. */
export async function pageMetadata(
  params: Promise<{ lang: string }>,
  page: Exclude<keyof Dictionary["meta"], "notFound">,
  path: string,
  absoluteTitle = false,
) {
  const { lang, t } = await pageLang(params);
  return pageMeta({
    lang,
    ogAlt: t.common.ogAlt,
    ...t.meta[page],
    path,
    absoluteTitle,
  });
}

/** Metadata for addresses that don't exist. */
export async function notFoundMetadata(params: Promise<{ lang: string }>) {
  const { t } = await pageLang(params);
  return {
    title: t.meta.notFound.title,
    // Don't inherit the home page's canonical, hreflang and share URL.
    alternates: { canonical: null, languages: {} },
    openGraph: null,
  };
}
