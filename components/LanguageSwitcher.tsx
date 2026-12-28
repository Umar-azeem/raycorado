"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import {
  LANG_COOKIE,
  LANGS,
  localizePath,
  stripLang,
  type Lang,
} from "@/lib/i18n/config";
import { keepPageState } from "@/lib/i18n/carryOver";

const names: Record<Lang, string> = { en: "English", es: "Español" };

function remember(lang: Lang) {
  document.cookie = `${LANG_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`;
}

// The language shown last. Survives moving between pages, resets on reload.
let shown: Lang | null = null;

export function LanguageSwitcher({
  lang,
  label,
  tone = "dark",
  onSwitch,
}: {
  lang: Lang;
  label: string;
  tone?: "dark" | "light";
  onSwitch?: () => void;
}) {
  const path = stripLang(usePathname());

  // Also covers the browser's Back button returning to the other language.
  useEffect(() => {
    if (shown && shown !== lang) remember(lang);
    shown = lang;
  }, [lang]);

  const frame =
    tone === "dark" ? "border-white/30 bg-white/10" : "border-border bg-card";
  const on =
    tone === "dark"
      ? "bg-white text-[#0A1F44]"
      : "bg-primary text-primary-foreground";
  const off =
    tone === "dark"
      ? "text-white hover:bg-white/15"
      : "text-muted-foreground hover:text-primary";
  const size =
    tone === "dark" ? "h-8 min-w-9 px-2 text-xs" : "h-11 min-w-14 px-4 text-base";

  return (
    <div
      role="group"
      aria-label={label}
      className={`flex w-fit shrink-0 items-center rounded-full border p-0.5 ${frame}`}
    >
      {LANGS.map((code, i) => (
        <span key={code} className="flex items-center">
          {i > 0 && (
            <span
              aria-hidden="true"
              className={`mx-0.5 h-4 w-px ${tone === "dark" ? "bg-white/40" : "bg-border"}`}
            />
          )}
          <Link
            href={localizePath(path, code)}
            hrefLang={code}
            lang={code}
            title={names[code]}
            scroll={false}
            aria-current={code === lang ? "true" : undefined}
            onClick={(e) => {
              remember(code);
              if (code === lang) return e.preventDefault();
              keepPageState();
              onSwitch?.();
            }}
            onAuxClick={() => remember(code)}
            className={`flex items-center justify-center rounded-full font-bold tracking-wide transition-colors ${size} ${code === lang ? on : off}`}
          >
            {code.toUpperCase()}
            <span className="sr-only"> {names[code]}</span>
          </Link>
        </span>
      ))}
    </div>
  );
}
