import Link from "next/link";
import {
  ArrowUpRight, Building2, FileText, Home, Landmark, Map, RefreshCw, Shield, Activity,
} from "lucide-react";
import { getLoanPrograms } from "@/app/data/loanPrograms";
import { localizePath, pageLang, pageMetadata } from "@/lib/i18n";
import { rich } from "@/lib/i18n/rich";

const icons = { Home, Shield, Landmark, Building2, RefreshCw, FileText, Activity, Map };

export const generateMetadata = ({ params }: { params: Promise<{ lang: string }> }) =>
  pageMetadata(params, "loanPrograms", "/loan-programs");

export default async function LoanProgramsPage({
  params,
}: { params: Promise<{ lang: string }> }) {
  const { lang, t } = await pageLang(params);

  return (
    <main className="pt-12">
      <section className="mx-auto max-w-7xl px-5 pb-16 lg:px-8 lg:pb-24">
        <p className="font-mono text-xs uppercase tracking-[.25em] text-primary">
          {t.loanPrograms.eyebrow}
        </p>
        <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-[-.05em] sm:text-7xl">
          {rich(t.loanPrograms.title, {
            hl: (c) => <span className="text-primary">{c}</span>,
          })}
        </h1>
        <p className="mt-8 max-w-2xl text-xl leading-8 text-muted-foreground">
          {t.home.programs.body}
        </p>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-7xl gap-px bg-border px-5 lg:grid-cols-2 lg:px-8">
          {getLoanPrograms(lang).map((program) => {
            const Icon = icons[program.icon as keyof typeof icons] ?? Home;
            return (
              <Link
                key={program.slug}
                href={localizePath(`/loan-programs/${program.slug}`, lang)}
                className={`group flex items-start gap-5 bg-card p-7 transition-colors hover:bg-muted sm:p-10 ${lang === "es" ? "max-[374px]:gap-3 max-[374px]:p-5" : ""}`}
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </span>
                <span className="min-w-0">
                  <strong className="block text-xl font-semibold">{program.title}</strong>
                  <small className="mt-2 block max-w-lg text-sm leading-6 text-muted-foreground">
                    {program.description}
                  </small>
                </span>
                <ArrowUpRight className="ml-auto size-5 shrink-0 text-primary opacity-60 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
