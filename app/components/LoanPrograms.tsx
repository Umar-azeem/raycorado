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
import { loanPrograms } from "@/app/data/loanPrograms";
import Link from "next/link";

const loanCategories = [
  {
    label: "DSCR Loans",
    slug: "dscr-loans",
    icon: Home,
  },
  {
    label: "Bank Statement Loans (BSL)",
    slug: "bank-statement-loans",
    icon: TrendingUp,
  },
  {
    label: "Refinance Mortgage Loans",
    slug: "refinance",
    icon: RefreshCw,
  },
  {
    label: "FHA Mortgage Loans",
    slug: "fha-loans",
    icon: Shield,
  },
  {
    label: "VA Mortgage Loans",
    slug: "va-home-loans",
    icon: Award,
  },
  {
    label: "Jumbo Loans",
    slug: "jumbo-loans",
    icon: Building2,
  },
  {
    label: "Home Equity Loans",
    slug: "home-equity-loans",
    icon: Landmark,
  },
  {
    label: "Rehab Mortgage Loans",
    slug: "rehab-loans",
    icon: FileText,
  },
];

// Optional: keep a canonical map so ordering stays in sync with data
const iconBySlug: Record<string, typeof Home> = Object.fromEntries(
  loanCategories.map((c) => [c.slug, c.icon]),
);

function LoanPrograms() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
      <div className="text-center">
        <p className="font-mono text-xs uppercase tracking-[.25em] text-primary">
          Our Loan Programs
        </p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          Find the right mortgage for you
        </h2>
        <p className="mt-4 text-muted-foreground">
          With over 20 years of experience, we help first-time homebuyers and
          seasoned investors find the right loan — with expert guidance,
          competitive rates, and a commitment to your success.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {loanCategories.map((category) => {
          const program = loanPrograms.find((p) => p.slug === category.slug);
          const Icon = iconBySlug[category.slug] ?? category.icon;
          const href = `/loan-programs/${category.slug}`;

          return (
            <Link
              key={category.slug}
              href={href}
              aria-label={`Learn more about ${category.label}`}
              className="group flex flex-col rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-lg hover:shadow-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <div className="mb-3 w-fit rounded-lg bg-primary/10 p-2.5 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="size-5" aria-hidden />
              </div>
              <h3 className="font-medium transition-colors group-hover:text-primary">
                {category.label}
              </h3>
              {program?.accent && (
                <p className="mt-1 text-xs text-muted-foreground">
                  {program.accent}
                </p>
              )}
              <span className="mt-3 inline-flex items-center text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                Learn more <ArrowUpRight className="ml-1 size-3" aria-hidden />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default LoanPrograms;