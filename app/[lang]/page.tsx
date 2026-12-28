
import Heros from "@/app/components/heros";
import MortgageCalculator from "@/app/components/MortgageCalculator";
import WhatWeDo from "@/app/components/WhatWeDo";
import Faq from "@/app/components/faq";
import Whatioffer from "@/app/components/Whatioffer";
import LoanPrograms from "@/app/components/LoanPrograms";
import Journey from "@/app/components/journey";
import { getLoanPrograms } from "@/app/data/loanPrograms";
import { pageLang, pageMetadata } from "@/lib/i18n";

export const generateMetadata = ({ params }: { params: Promise<{ lang: string }> }) =>
  pageMetadata(params, "home", "/", true);

export default async function Page({
  params,
}: { params: Promise<{ lang: string }> }) {
  const { lang, t } = await pageLang(params);

  return (
    <main>
      <Heros lang={lang} t={t.home.hero} applyNow={t.common.applyNow} />
      <Whatioffer lang={lang} t={t.home.offer} />
      <LoanPrograms
        lang={lang}
        t={t.home.programs}
        cards={t.home.programCards}
        learnMore={t.common.learnMore}
        programs={getLoanPrograms(lang)}
      />
      <WhatWeDo t={t.home.whatWeDo} />
      <MortgageCalculator lang={lang} t={t.calculator} />
      <Journey lang={lang} t={t.home.journey} common={t.common} />
      <Faq t={t.home.faq} />
    </main>
  );
}
