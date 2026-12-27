import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import {
  pageMeta,
  siteConfig,
  licensedStatesText,
  SMS_CONSENT_TEXT,
} from "@/lib/site";
import { TERMS_OF_USE_SECTIONS, TERMS_OF_USE_UPDATED } from "@/lib/terms";

export const metadata = pageMeta({
  title: "Terms of Use",
  description: `Terms of Use for the ${siteConfig.name} website, including SMS messaging terms.`,
  path: "/terms-of-use",
});

// No wording on this page is drafted by the developer: approved sections come
// from lib/terms.ts; the SMS terms and licensing lines are the same text used
// elsewhere on the site.
export default function TermsOfUsePage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Use"
      updated={TERMS_OF_USE_UPDATED || undefined}
    >
      {TERMS_OF_USE_SECTIONS.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.body.map((p, i) => (
            <p key={i} className="mt-3">
              {p}
            </p>
          ))}
        </section>
      ))}
      <section>
        <h2>SMS messaging terms</h2>
        <p className="mt-3">
          The SMS consent box on our contact form reads, word for word:
        </p>
        <blockquote className="mt-3 rounded-lg border-l-4 border-primary bg-primary/5 p-4 text-foreground">
          &ldquo;{SMS_CONSENT_TEXT}&rdquo;
        </blockquote>
        <p className="mt-3">
          See our <Link href="/privacy-policy">Privacy Policy</Link>.
        </p>
      </section>
      <section>
        <h2>Licensing</h2>
        <p className="mt-3">
          {siteConfig.loanOfficer}, NMLS #{siteConfig.nmls}. Licensed in{" "}
          {licensedStatesText}. {siteConfig.legalName}, powered by{" "}
          {siteConfig.companyName}, NMLS #{siteConfig.companyNmls}. Equal
          Housing Opportunity.
        </p>
      </section>
    </LegalPage>
  );
}
