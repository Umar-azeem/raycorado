
import Heros from "./components/heros";
import MortgageCalculator from "./components/MortgageCalculator";
import WhatWeDo from "./components/WhatWeDo";
import Faq from "./components/faq";
import Whatioffer from "./components/Whatioffer";
import LoanPrograms from "./components/LoanPrograms";
import Journey from "./components/journey";
import { pageMeta, siteConfig } from "@/lib/site";

export const metadata = pageMeta({
  title: siteConfig.name,
  description: siteConfig.description,
  path: "/",
  absoluteTitle: true,
});

export default function Page() {
  return (
    <main>
      <Heros />
      <Whatioffer/>
      <LoanPrograms/>
      <WhatWeDo />
      <MortgageCalculator />
      <Journey/>
      <Faq />
    </main>
  );
}
