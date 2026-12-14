import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { pageMeta, siteConfig, licensedStatesText } from "@/lib/site";

export const metadata = pageMeta({
  title: "Terms of Use",
  description: `Terms of Use for the ${siteConfig.name} website, including SMS messaging terms.`,
  path: "/terms-of-use",
});

// DRAFT: Chavi / West Capital Lending compliance to supply or approve the
// final Terms of Use text before launch (fix list Step 4.1).
export default function TermsOfUsePage() {
  const { name, legalName, phone, email, address } = siteConfig;
  return (
    <LegalPage eyebrow="Legal" title="Terms of Use" updated="December 15, 2026">
      <section>
        <h2>Acceptance of these terms</h2>
        <p className="mt-3">
          By using this website, operated by {legalName} (&ldquo;{name},&rdquo;
          &ldquo;we,&rdquo; or &ldquo;us&rdquo;), you agree to these Terms of
          Use and to our <Link href="/privacy-policy">Privacy Policy</Link>. If
          you do not agree, please do not use the site.
        </p>
      </section>
      <section>
        <h2>Information only, not an offer of credit</h2>
        <p className="mt-3">
          Content on this site is general information about mortgage products.
          It is not an offer to lend, a commitment to lend, or a rate lock.
          Rates, payments, terms and program availability are examples only and
          may change or not be available at commitment or closing. All loans are
          subject to credit approval, underwriting, property appraisal and
          program guidelines. Loans are offered through {siteConfig.companyName},
          NMLS #{siteConfig.companyNmls}, only in states where it and the loan
          originator are licensed ({licensedStatesText}).
        </p>
      </section>
      <section>
        <h2>Calculators</h2>
        <p className="mt-3">
          Calculators are for illustration only. Results are estimates based on
          the figures you enter and do not include every cost of a loan.
        </p>
      </section>
      <section>
        <h2>SMS messaging terms</h2>
        <p className="mt-3">
          If you check the SMS consent box on our contact form and click
          &ldquo;Send my message,&rdquo; you agree to receive text messages from{" "}
          {name} about your inquiry and loan. Message frequency varies. Message
          and data rates may apply. Reply STOP to opt out or HELP for help.
          Consent is not a condition of purchase. See our{" "}
          <Link href="/privacy-policy">Privacy Policy</Link> for how we handle
          your information.
        </p>
      </section>
      <section>
        <h2>Third-party links</h2>
        <p className="mt-3">
          Links to other sites, including the online loan application, are
          provided for convenience. We are not responsible for the content or
          privacy practices of sites we do not operate.
        </p>
      </section>
      <section>
        <h2>Intellectual property</h2>
        <p className="mt-3">
          The text, logos and images on this site belong to {legalName} or are
          used with permission, and may not be copied without written consent.
        </p>
      </section>
      <section>
        <h2>Limitation of liability</h2>
        <p className="mt-3">
          The site is provided &ldquo;as is.&rdquo; To the extent permitted by
          law, we are not liable for any loss arising from your use of the site
          or reliance on its content.
        </p>
      </section>
      <section>
        <h2>Changes and contact</h2>
        <p className="mt-3">
          We may update these terms at any time; the date above shows the latest
          version. Questions: {phone}, <a href={`mailto:${email}`}>{email}</a>,{" "}
          {address.street}, {address.cityStateZip}.
        </p>
      </section>
    </LegalPage>
  );
}
