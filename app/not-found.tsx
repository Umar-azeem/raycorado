import Link from "next/link";

export const metadata = {
  title: "Page not found",
  // Don't inherit the home page's canonical and share URL.
  alternates: { canonical: null },
  openGraph: null,
};

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-5 py-24 text-center">
      <p className="font-mono text-xs uppercase tracking-[.25em] text-primary">
        Error 404
      </p>
      <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">
        We couldn&apos;t find that page.
      </h1>
      <p className="mt-5 max-w-md text-lg text-muted-foreground">
        The link may be old or mistyped. These will get you back on track:
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground hover:brightness-110">
          Home
        </Link>
        <Link href="/loan-programs" className="rounded-full border border-border px-6 py-3 font-semibold hover:border-primary hover:text-primary">
          Loan Programs
        </Link>
        <Link href="/contact" className="rounded-full border border-border px-6 py-3 font-semibold hover:border-primary hover:text-primary">
          Contact
        </Link>
      </div>
    </main>
  );
}
