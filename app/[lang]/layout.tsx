import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { notFound } from "next/navigation";
import { getLoanPrograms } from "@/app/data/loanPrograms";
import { LANGS, isLang, pageLang } from "@/lib/i18n";
import { pageMeta, siteConfig } from "@/lib/site";
import "../globals.css";

type Params = { params: Promise<{ lang: string }> };

// Every page is built once per language.
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, t } = await pageLang(params);
  return {
    metadataBase: new URL(siteConfig.url),
    ...pageMeta({
      lang,
      ogAlt: t.common.ogAlt,
      ...t.meta.home,
      path: "/",
      absoluteTitle: true,
    }),
    title: {
      default: t.meta.home.title,
      template: `%s | ${siteConfig.name}`,
    },
    applicationName: siteConfig.name,
  };
}

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: siteConfig.themeColor,
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode }> & Params) {
  if (!isLang((await params).lang)) notFound();
  const { lang, t } = await pageLang(params);
  const programs = getLoanPrograms(lang).map(({ slug, title }) => ({ slug, title }));

  return (
    <html lang={lang}>
      <body className="font-sans antialiased">
        <Navbar lang={lang} t={t.nav} common={t.common} programs={programs} />
        {children}
        <Footer lang={lang} t={t} programs={programs} />
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
