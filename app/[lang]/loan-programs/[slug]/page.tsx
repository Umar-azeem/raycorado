import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ChevronRight, Home } from "lucide-react";
import {
  loanSlugs, getLoanProgram, programTestimonials,
} from "@/app/data/loanPrograms";
import { pageMeta, siteConfig } from "@/lib/site";
import { localizePath, notFoundMetadata, pageLang } from "@/lib/i18n";
import { fill } from "@/lib/i18n/rich";

export function generateStaticParams() {
  return loanSlugs;
}

export async function generateMetadata({
  params,
}: { params: Promise<{ lang: string; slug: string }> }) {
  const { slug } = await params;
  const { lang, t } = await pageLang(params);
  const program = getLoanProgram(slug, lang);
  return program
    ? pageMeta({
        lang,
        ogAlt: t.common.ogAlt,
        title: program.title,
        description: program.description,
        path: `/loan-programs/${program.slug}`,
      })
    : notFoundMetadata(params);
}

export default async function LoanProgramPage({
  params,
}: { params: Promise<{ lang: string; slug: string }> }) {
  const { slug } = await params;
  const { lang, t } = await pageLang(params);
  const program = getLoanProgram(slug, lang);
  if (!program) notFound();

  const text = t.loanPrograms;
  const quotes = programTestimonials(program, lang);
  const contact = localizePath("/contact", lang);

  return (
    <main className="pt-12">
      {/* HERO */}
      <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-8 lg:pb-32">
        <Link
          href={localizePath("/loan-programs", lang)}
          className="inline-flex min-h-8 items-center gap-2 text-sm text-muted-foreground hover:text-primary"
        >
          <ChevronRight className="size-4 rotate-180" /> {text.all}
        </Link>
        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_320px] lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[.25em] text-primary">
              {program.accent}
            </p>
            {/* Spanish titles have longer words: one size down on small phones */}
            <h1 className={`mt-6 max-w-4xl font-semibold tracking-[-.05em] sm:text-7xl ${lang === "es" ? "text-4xl min-[420px]:text-5xl" : "text-5xl"}`}>
              {program.title}<span className="text-primary">.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-xl leading-8 text-muted-foreground">
              {program.description}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href={contact}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground transition hover:brightness-110"
              >
                {text.talk} <ArrowRight className="size-4" />
              </Link>
              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 font-semibold transition hover:border-primary hover:text-primary"
              >
                +1 (972) 608-3563
              </a>
            </div>
          </div>
          <div className="rounded-2xl border border-primary/30 bg-primary/10 p-7">
            <Home className="size-7 text-primary" />
            <strong className="mt-8 block text-lg">{text.guidanceTitle}</strong>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {text.guidanceBody}
            </p>
          </div>
        </div>
      </section>

      {/* OVERVIEW + IDEAL FOR */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 py-24 lg:grid-cols-[1fr_340px] lg:px-8 lg:py-32">
          <article>
            <p className="font-mono text-xs uppercase tracking-[.25em] text-primary">
              {text.closerLook}
            </p>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight">
              {fill(text.madeClear, { title: program.title })}
            </h2>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground">
              {program.overview}
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {program.benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex gap-3 rounded-xl border border-border p-4 text-sm leading-6"
                >
                  <Check className="mt-1 size-4 shrink-0 text-primary" />
                  {benefit}
                </div>
              ))}
            </div>
          </article>
          <aside className="rounded-2xl border border-border bg-background p-7">
            <p className="font-mono text-xs uppercase tracking-[.25em] text-primary">
              {text.fitEyebrow}
            </p>
            <h3 className="mt-5 text-2xl font-semibold">{text.fitTitle}</h3>
            <ul className="mt-7 flex flex-col gap-4 text-sm text-muted-foreground">
              {program.idealFor.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check className="size-4 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* STEPS */}
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
        <p className="font-mono text-xs uppercase tracking-[.25em] text-primary">
          {text.processEyebrow}
        </p>
        <h2 className="mt-5 text-4xl font-semibold tracking-tight">
          {text.processTitle}
        </h2>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {text.steps.map((step, i) => (
            <div key={step.title} className="border-t border-border pt-6">
              <span className="font-mono text-sm text-primary">0{i + 1}</span>
              <h3 className="mt-8 text-xl font-semibold">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIAL + CTA */}
      <section className="border-y border-border bg-primary px-5 py-16 text-primary-foreground lg:px-8 m-4 rounded-2xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            {quotes.map((quote, i) => (
              <figure key={quote.name} className={i > 0 ? "mt-6" : undefined}>
                <blockquote className="text-lg font-medium">&ldquo;{quote.text}&rdquo;</blockquote>
                <figcaption className="mt-3 text-sm opacity-80">{quote.name}</figcaption>
              </figure>
            ))}
            {quotes.length > 0 ? (
              <span className="mt-3 block text-xs opacity-80">
                {text.testimonialDisclosure}
                {text.testimonialTranslated && ` ${text.testimonialTranslated}`}
              </span>
            ) : (
              <>
                {/* Same wording as the home page call to action */}
                <h2 className="text-lg font-medium">{t.home.journey.title}</h2>
                <p className="mt-3 text-sm opacity-80">
                  {t.home.journey.body}
                </p>
              </>
            )}
          </div>
          <Link
            href={contact}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-primary-foreground px-4 py-2 font-semibold text-primary transition hover:opacity-90"
          >
            {text.startConversation} <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
