import { LegalPage } from "@/components/LegalPage";
import { pageMeta, siteConfig, licensedStatesText } from "@/lib/site";

export const metadata = pageMeta({
  title: "Disclosures",
  description: `Licensing disclosures and the Texas consumer complaint and recovery fund notice for ${siteConfig.name}.`,
  path: "/disclosures",
});

// Texas notice text follows the Texas Department of Savings and Mortgage
// Lending (SML) required website notice. Chavi to confirm with West Capital
// Lending compliance which version applies (Mortgage Company, 7 TAC
// §56.200(c), or Mortgage Banker, 7 TAC §57.200(c)) and the current wording.
export default function DisclosuresPage() {
  return (
    <LegalPage eyebrow="Legal" title="Disclosures">
      <section>
        <h2>Licensing</h2>
        <p className="mt-3">
          {siteConfig.loanOfficer}, NMLS #{siteConfig.nmls}. Licensed in{" "}
          {licensedStatesText}.
        </p>
        <p className="mt-2">
          {siteConfig.legalName}, powered by {siteConfig.companyName}, NMLS #
          {siteConfig.companyNmls}. {siteConfig.address.street},{" "}
          {siteConfig.address.cityStateZip}.
        </p>
        <p className="mt-2">
          Verify licensing at{" "}
          <a
            href={siteConfig.nmlsConsumerAccessUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            www.nmlsconsumeraccess.org
          </a>
          . Equal Housing Opportunity.
        </p>
      </section>
      <section>
        <h2>Texas consumer complaint and recovery fund notice</h2>
        <p className="mt-3 uppercase">
          Consumers wishing to file a complaint against a company or a
          residential mortgage loan originator should complete and send a
          complaint form to the Texas Department of Savings and Mortgage
          Lending, 2601 North Lamar, Suite 201, Austin, Texas 78705. Complaint
          forms and instructions may be obtained from the department&rsquo;s
          website at{" "}
          <a href="https://www.sml.texas.gov" target="_blank" rel="noopener noreferrer">
            www.sml.texas.gov
          </a>
          . A toll-free consumer hotline is available at 1-877-276-5550.
        </p>
        <p className="mt-3 uppercase">
          The department maintains a recovery fund to make payments of certain
          actual out of pocket damages sustained by borrowers caused by acts of
          licensed residential mortgage loan originators. A written application
          for reimbursement from the recovery fund must be filed with and
          investigated by the department prior to the payment of a claim. For
          more information about the recovery fund, please consult the
          department&rsquo;s website at www.sml.texas.gov.
        </p>
      </section>
<<<<<<< HEAD
      <section>
        <h2>Rates and testimonials</h2>
        <p className="mt-3">
          Rates and payments shown on this site are examples only, are not an
          offer of credit, and may change or not be available at commitment or
          closing. Testimonials reflect the experience of individual clients and
          are not a guarantee of future results; your experience may differ.
        </p>
      </section>
=======
>>>>>>> d30ae55 (fix 2nd)
    </LegalPage>
  );
}
