import { LegalPage } from "@/components/LegalPage";
import { siteConfig, licensedStatesText } from "@/lib/site";
import { pageLang, pageMetadata } from "@/lib/i18n";
import { rich } from "@/lib/i18n/rich";

export const generateMetadata = ({ params }: { params: Promise<{ lang: string }> }) =>
  pageMetadata(params, "disclosures", "/disclosures");

// Texas notice text follows the Texas Department of Savings and Mortgage
// Lending (SML) required website notice. Chavi to confirm with West Capital
// Lending compliance which version applies (Mortgage Company, 7 TAC
// §56.200(c), or Mortgage Banker, 7 TAC §57.200(c)) and the current wording.
// The Spanish notice is our translation, not an SML text: same check applies.
export default async function DisclosuresPage({
  params,
}: { params: Promise<{ lang: string }> }) {
  const { lang, t } = await pageLang(params);

  return (
    <LegalPage lang={lang} t={t} title={t.meta.disclosures.title}>
      <section>
        <h2>{t.legal.licensing}</h2>
        <p className="mt-3">
          {siteConfig.loanOfficer}, NMLS #{siteConfig.nmls}. {t.common.licensedIn}{" "}
          {licensedStatesText}.
        </p>
        <p className="mt-2">
          {siteConfig.legalName}, {t.footer.poweredBy} {siteConfig.companyName}, NMLS #
          {siteConfig.companyNmls}. {siteConfig.address.street},{" "}
          {siteConfig.address.cityStateZip}.
        </p>
        <p className="mt-2">
          {rich(t.disclosures.verify, {
            a: (c) => (
              <a href={siteConfig.nmlsConsumerAccessUrl} target="_blank" rel="noopener noreferrer">
                {c}
              </a>
            ),
          })}
        </p>
      </section>
      <section>
        <h2>{t.disclosures.texasTitle}</h2>
        <p className="mt-3 uppercase">
          {rich(t.disclosures.texas1, {
            a: (c) => (
              <a href="https://www.sml.texas.gov" target="_blank" rel="noopener noreferrer">
                {c}
              </a>
            ),
          })}
        </p>
        <p className="mt-3 uppercase">
          {t.disclosures.texas2}
        </p>
      </section>
    </LegalPage>
  );
}
