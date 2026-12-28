import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { siteConfig, licensedStatesText } from "@/lib/site";
import { localizePath, pageLang, pageMetadata } from "@/lib/i18n";
import { rich } from "@/lib/i18n/rich";
import {
  TERMS_OF_USE_SECTIONS,
  TERMS_OF_USE_SECTIONS_ES,
  TERMS_OF_USE_UPDATED,
  TERMS_OF_USE_UPDATED_ES,
} from "@/lib/terms";

export const generateMetadata = ({ params }: { params: Promise<{ lang: string }> }) =>
  pageMetadata(params, "terms", "/terms-of-use");

// No wording on this page is drafted by the developer: approved sections come
// from lib/terms.ts; the SMS terms and licensing lines are the same text used
// elsewhere on the site.
export default async function TermsOfUsePage({
  params,
}: { params: Promise<{ lang: string }> }) {
  const { lang, t } = await pageLang(params);
  const spanish = lang === "es" && TERMS_OF_USE_SECTIONS_ES.length > 0;
  const sections = spanish ? TERMS_OF_USE_SECTIONS_ES : TERMS_OF_USE_SECTIONS;
  const updated = (spanish && TERMS_OF_USE_UPDATED_ES) || TERMS_OF_USE_UPDATED;

  return (
    <LegalPage
      lang={lang}
      t={t}
      title={t.common.termsOfUse}
      updated={updated || undefined}
    >
      {sections.map((section) => (
        <section key={section.heading} lang={lang === "es" && !spanish ? "en" : undefined}>
          <h2>{section.heading}</h2>
          {section.body.map((p, i) => (
            <p key={i} className="mt-3">
              {p}
            </p>
          ))}
        </section>
      ))}
      <section>
        <h2>{t.terms.smsTitle}</h2>
        <p className="mt-3">
          {t.terms.smsIntro}
        </p>
        <blockquote className="mt-3 rounded-lg border-l-4 border-primary bg-primary/5 p-4 text-foreground">
          &ldquo;{t.common.smsConsent}&rdquo;
        </blockquote>
        <p className="mt-3">
          {rich(t.terms.seePrivacy, {
            a: (c) => <Link href={localizePath("/privacy-policy", lang)}>{c}</Link>,
          })}
        </p>
      </section>
      <section>
        <h2>{t.legal.licensing}</h2>
        <p className="mt-3">
          {siteConfig.loanOfficer}, NMLS #{siteConfig.nmls}. {t.common.licensedIn}{" "}
          {licensedStatesText}. {siteConfig.legalName}, {t.footer.poweredBy}{" "}
          {siteConfig.companyName}, NMLS #{siteConfig.companyNmls}. {t.common.equalHousing}.
        </p>
      </section>
    </LegalPage>
  );
}
