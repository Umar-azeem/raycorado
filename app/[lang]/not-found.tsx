import Link from "next/link";
import { getDictionary, LANGS, localizePath, notFoundMetadata, type Lang } from "@/lib/i18n";
import { NotFoundInLanguage } from "@/components/NotFoundInLanguage";

export const generateMetadata = ({ params }: { params: Promise<{ lang: string }> }) =>
  notFoundMetadata(params);

function Message({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const to = (path: string) => localizePath(path, lang);
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-5 py-24 text-center">
      <p className="font-mono text-xs uppercase tracking-[.25em] text-primary">
        {t.notFound.eyebrow}
      </p>
      <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">
        {t.notFound.title}
      </h1>
      <p className="mt-5 max-w-md text-lg text-muted-foreground">
        {t.notFound.body}
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href={to("/")} className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground hover:brightness-110">
          {t.nav.home}
        </Link>
        <Link href={to("/loan-programs")} className="rounded-full border border-border px-6 py-3 font-semibold hover:border-primary hover:text-primary">
          {t.nav.loanPrograms}
        </Link>
        <Link href={to("/contact")} className="rounded-full border border-border px-6 py-3 font-semibold hover:border-primary hover:text-primary">
          {t.nav.contact}
        </Link>
      </div>
    </main>
  );
}

// Next.js doesn't tell a not-found page which language it is in, so both are
// prepared here and the client component shows the right one.
export default function NotFound() {
  return (
    <NotFoundInLanguage
      messages={Object.fromEntries(LANGS.map((l) => [l, <Message key={l} lang={l} />]))}
    />
  );
}
