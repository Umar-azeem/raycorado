// Languages and URLs.
//   English: /about, /loan-programs/fha-loans ...  (unchanged, no prefix)
//   Spanish: /es/about, /es/loan-programs/fha-loans ...
// next.config.mjs maps the English URLs onto app/[lang] with lang = "en".
export const LANGS = ["en", "es"] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = "en";

/** Remembers the visitor's choice; read by the redirects in next.config.mjs. */
export const LANG_COOKIE = "site_lang";

export const isLang = (v: string): v is Lang =>
  (LANGS as readonly string[]).includes(v);

/** "/es/about" and "/en/about" → "/about" */
export function stripLang(pathname: string): string {
  return pathname.replace(/^\/(en|es)(?=\/|$)/, "") || "/";
}

/** The address of a page in the given language. Pass the English path. */
export function localizePath(path: string, lang: Lang): string {
  if (lang === DEFAULT_LANG) return path;
  return path === "/" ? `/${lang}` : `/${lang}${path}`;
}
