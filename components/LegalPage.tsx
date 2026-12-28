import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { localizePath, type Dictionary, type Lang } from "@/lib/i18n";

export function LegalPage({
  lang,
  t,
  title,
  updated,
  children,
}: {
  lang: Lang;
  t: Dictionary;
  title: string;
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <main className="overflow-x-hidden">
      <section className="bg-gradient-to-r from-[#033DB7] to-[#447df8] py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-5 text-center lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[.25em] text-white/80">
            {t.legal.eyebrow}
          </p>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {title}
          </h1>
          {updated && (
            <p className="mt-3 text-sm text-white/70">{t.common.lastUpdated} {updated}</p>
          )}
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-5 py-14 lg:px-8 lg:py-20">
        <div className="space-y-8 rounded-2xl border border-border bg-card p-6 text-sm leading-relaxed text-muted-foreground shadow-lg sm:p-10 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground [&_a]:text-primary [&_a]:py-2.5 [&_a]:underline">
          {children}
        </div>
        <div className="mt-10 text-center">
          <Link
            href={localizePath("/contact", lang)}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:brightness-110"
          >
            {t.legal.questions} <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
