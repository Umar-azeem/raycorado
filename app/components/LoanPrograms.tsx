import {
  Home,
  TrendingUp,
  RefreshCw,
  Shield,
  Award,
  Building2,
  Landmark,
  FileText,
  Map,
  ArrowUpRight,
} from "lucide-react";
import type { LoanProgram } from "@/app/data/loanPrograms";
import Link from "next/link";
import { fill } from "@/lib/i18n/rich";
import { localizePath, type Dictionary, type Lang } from "@/lib/i18n";

const loanCategories = [
  {
    slug: "dscr-loans",
    icon: Home,
  },
  {
    slug: "bank-statement-loans",
    icon: TrendingUp,
  },
  {
    slug: "refinance",
    icon: RefreshCw,
  },
  {
    slug: "fha-loans",
    icon: Shield,
  },
  {
    slug: "va-home-loans",
    icon: Award,
  },
  {
    slug: "jumbo-loans",
    icon: Building2,
  },
  {
    slug: "home-equity-loans",
    icon: Landmark,
  },
  {
    slug: "rehab-loans",
    icon: FileText,
  },
] as const;

// Optional: keep a canonical map so ordering stays in sync with data
const iconBySlug: Record<string, typeof Home> = Object.fromEntries(
  loanCategories.map((c) => [c.slug, c.icon]),
);

function LoanPrograms({
  lang,
  t,
  cards,
  learnMore,
  programs,
}: {
  lang: Lang;
  t: Dictionary["home"]["programs"];
  cards: Dictionary["home"]["programCards"];
  learnMore: string;
  programs: LoanProgram[];
}) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
      <div className="text-center">
        <p className="font-mono text-xs uppercase tracking-[.25em] text-primary">
          {t.eyebrow}
        </p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          {t.title}
        </h2>
        <p className="mt-4 text-muted-foreground">
          {t.body}
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {loanCategories.map((category) => {
          const program = programs.find((p) => p.slug === category.slug);
          const Icon = iconBySlug[category.slug] ?? category.icon;
          const href = localizePath(`/loan-programs/${category.slug}`, lang);
          const label = cards[category.slug];

          return (
            <Link
              key={category.slug}
              href={href}
              aria-label={fill(t.learnMoreAbout, { name: label })}
              className="group flex flex-col rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-lg hover:shadow-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <div className="mb-3 w-fit rounded-lg bg-primary/10 p-2.5 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="size-5" aria-hidden />
              </div>
              <h3 className="font-medium transition-colors group-hover:text-primary">
                {label}
              </h3>
              {program?.accent && (
                <p className="mt-1 text-xs text-muted-foreground">
                  {program.accent}
                </p>
              )}
              <span className="mt-3 inline-flex items-center text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                {learnMore} <ArrowUpRight className="ml-1 size-3" aria-hidden />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default LoanPrograms;
