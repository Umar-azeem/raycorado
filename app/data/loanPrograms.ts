// app/data/loanPrograms.ts

export type LoanCategory = "buy" | "refinance" | "investor" | "specialty";

export type LoanProgram = {
  slug: string;
  title: string;
  accent: string;
  icon:
    | "Home"
    | "Shield"
    | "Landmark"
    | "Building2"
    | "RefreshCw"
    | "FileText"
    | "Activity"
    | "Map";
  description: string;
  overview: string;
  benefits: string[];
  idealFor: string[];

  // --- fields added for the client audit (P1) ---
  category: LoanCategory;
  seoTitle: string;
  seoDescription: string;
  disclaimer: string;
  active: boolean;
};

export const loanPrograms: LoanProgram[] = [
  // ============================================================
  // BUY
  // ============================================================
  {
    slug: "conventional-loans",
    title: "Conventional Loans",
    accent: "Not government-insured",
    icon: "Home",
    category: "buy",
    seoTitle: "Conventional Loans (Fixed & ARM) | One Nine Homes",
    seoDescription:
      "Conventional fixed-rate and adjustable-rate mortgages. Learn down payment options, PMI, and qualification guidelines with a licensed loan originator.",
    disclaimer:
      "Conventional loans are not government-insured. Fannie Mae and Freddie Mac purchase or guarantee eligible loans, but they do not insure every conventional loan. Minimum down payment varies by program and credit profile; private mortgage insurance (PMI) is typically required with less than 20% down. Prepayment penalties vary by lender and program. All loans subject to credit approval and underwriting.",
    active: true,
    description:
      "Conventional fixed and adjustable-rate mortgages for buyers with solid credit and documented income. Not government-insured.",
    overview:
      "Conventional loans are mortgages that are not insured or guaranteed by a government agency. Many conventional loans are sold to Fannie Mae or Freddie Mac after closing — those agencies purchase or guarantee eligible loans, but not every conventional loan meets their guidelines. Fixed-rate and adjustable-rate options are available. Minimum down payment and mortgage insurance requirements depend on the specific program and your credit profile, and we'll walk you through those before you apply.",
    benefits: [
      "Fixed-rate and adjustable-rate options available",
      "Down payment options vary by program and credit profile",
      "PMI may be required when down payment is less than 20%",
      "Prepayment penalties vary by lender and program",
      "Not government-insured",
    ],
    idealFor: [
      "Buyers with steady, documented income",
      "Buyers with a range of down payment amounts",
      "Homeowners refinancing a conventional loan",
      "Borrowers who want fixed- or adjustable-rate options",
    ],
  },
  {
    slug: "fha-loans",
    title: "FHA Loans",
    accent: "Government-insured",
    icon: "Shield",
    category: "buy",
    seoTitle: "FHA Loans | Low Down Payment Mortgages | One Nine Homes",
    seoDescription:
      "FHA-insured mortgages. Learn about the 3.5% down payment option for eligible borrowers, mortgage insurance premiums, owner-occupancy rules, and loan limits.",
    disclaimer:
      "FHA loans are insured by the Federal Housing Administration. A 3.5% down payment is available to eligible borrowers who meet FHA credit and underwriting guidelines; other borrowers may qualify with a larger down payment. FHA mortgage insurance premiums (both upfront and annual) apply. FHA loans are generally for owner-occupied primary residences; occupancy and eligibility requirements apply. Loan limits vary by county. All loans subject to credit approval and underwriting.",
    active: true,
    description:
      "FHA-insured mortgages for eligible buyers. A 3.5% down payment option is available for borrowers who meet FHA guidelines; mortgage insurance applies.",
    overview:
      "FHA loans are insured by the Federal Housing Administration. Eligible borrowers may qualify with a down payment as low as 3.5%, subject to FHA credit and underwriting guidelines. FHA mortgage insurance premiums apply — both an upfront premium and an annual premium — and FHA loans are generally limited to owner-occupied primary residences. Loan limits vary by county and are set annually by HUD. We'll review your eligibility and the current limits before you apply.",
    benefits: [
      "3.5% down payment available for eligible borrowers",
      "FHA mortgage insurance premiums apply (upfront and annual)",
      "Credit guidelines set by FHA — eligibility varies by borrower",
      "Generally limited to owner-occupied primary residences",
      "Loan limits vary by county",
    ],
    idealFor: [
      "First-time homebuyers who meet FHA guidelines",
      "Borrowers with a limited down payment",
      "Owner-occupants buying a primary residence",
      "Borrowers whose credit profile fits FHA underwriting",
    ],
  },
  {
    slug: "va-home-loans",
    title: "VA Home Loans",
    accent: "For eligible veterans",
    icon: "Landmark",
    category: "buy",
    seoTitle: "VA Home Loans for Eligible Veterans | One Nine Homes",
    seoDescription:
      "VA-backed mortgages for eligible veterans, active-duty service members, and surviving spouses. Zero down payment may be available; VA funding fee may apply.",
    disclaimer:
      "VA loans are guaranteed by the U.S. Department of Veterans Affairs and require a Certificate of Eligibility. Zero down payment may be available to eligible borrowers with sufficient entitlement, subject to lender and VA conditions. A VA funding fee may apply; certain veterans are exempt. VA loans do not require monthly mortgage insurance, but other costs (such as the funding fee, taxes, and insurance) still apply. All loans subject to credit approval and underwriting.",
    active: true,
    description:
      "VA-backed mortgages for eligible veterans, active-duty service members, and surviving spouses. Zero down payment may be available; funding fee may apply.",
    overview:
      "VA loans are guaranteed by the U.S. Department of Veterans Affairs and are available to eligible veterans, active-duty service members, National Guard and Reserve members, and some surviving spouses. Zero down payment may be available to borrowers with sufficient entitlement, subject to lender and VA conditions. A VA funding fee may apply — certain veterans are exempt — and while VA loans do not require monthly mortgage insurance, other costs such as taxes and homeowners insurance still apply. We'll help you obtain your Certificate of Eligibility and confirm your entitlement.",
    benefits: [
      "Zero down payment may be available with sufficient entitlement",
      "No monthly mortgage insurance required",
      "VA funding fee may apply; some veterans are exempt",
      "Guaranteed by the U.S. Department of Veterans Affairs",
      "Certificate of Eligibility required",
    ],
    idealFor: [
      "Eligible veterans and active-duty service members",
      "National Guard and Reserve members",
      "Some surviving spouses of eligible service members",
      "Borrowers with sufficient VA entitlement",
    ],
  },
  {
    slug: "jumbo-loans",
    title: "Jumbo Loans",
    accent: "Above conforming limits",
    icon: "Building2",
    category: "buy",
    seoTitle: "Jumbo Loans Above Conforming Limits | One Nine Homes",
    seoDescription:
      "Financing above conforming loan limits for higher-value properties. Learn about reserves, down payment, and documentation requirements for jumbo loans.",
    disclaimer:
      "Jumbo loans exceed conforming loan limits. Eligibility, property type, down payment, reserve requirements, and documentation vary by lender and program. Investor financing is not available under all jumbo programs. Rates and closing costs vary. All loans subject to credit approval and underwriting.",
    active: true,
    description:
      "Financing above conforming loan limits for higher-value homes. Eligibility, reserves, and documentation vary by program.",
    overview:
      "Jumbo loans are mortgages that exceed the conforming loan limits set by Fannie Mae and Freddie Mac. Because they aren't sold to those agencies, jumbo guidelines are set by individual lenders — which means down payment, reserve requirements, property type, and documentation vary significantly by program. Some jumbo programs allow investor financing and some do not. We'll compare jumbo options and help you confirm which program fits your financial picture.",
    benefits: [
      "Financing above conforming loan limits",
      "Fixed and adjustable-rate options (varies by lender)",
      "Eligibility and property type vary by program",
      "Reserve and documentation requirements vary by lender",
      "Investor financing not available under all jumbo programs",
    ],
    idealFor: [
      "Buyers of higher-value primary residences",
      "Borrowers with strong reserves and documentation",
      "Homeowners refinancing a higher-value property",
      "Buyers whose loan amount exceeds conforming limits",
    ],
  },

  // ============================================================
  // REFINANCE
  // ============================================================
  {
    slug: "refinance",
    title: "Refinance Mortgage Loans",
    accent: "Rate · Term · Cash-out",
    icon: "RefreshCw",
    category: "refinance",
    seoTitle: "Mortgage Refinance — Rate, Term, or Cash-Out | One Nine Homes",
    seoDescription:
      "Refinance to change your rate or term, or access home equity. Understand break-even, closing costs, and how refinancing can increase lifetime cost.",
    disclaimer:
      "Refinancing replaces your current loan with a new one. Closing costs apply, and refinancing can increase your total lifetime cost depending on the new rate, term, and fees. A break-even analysis should be reviewed before you proceed. Cash-out refinancing replaces your first mortgage with a larger loan and may have state-specific restrictions (including Texas). Prepayment penalties vary by lender and program. All loans subject to credit approval and underwriting.",
    active: true,
    description:
      "Refinance to change your rate or term, or access home equity. Closing costs apply and lifetime cost may increase.",
    overview:
      "Refinancing replaces your existing mortgage with a new one. Common reasons include lowering your rate, changing your term, or accessing equity through a cash-out refinance. Every refinance has closing costs, and whether it saves you money depends on how long you stay in the home — we'll walk through a break-even analysis before you decide. Cash-out refinances may be subject to state-specific rules (including Texas). Prepayment penalties, where they exist, vary by lender and program.",
    benefits: [
      "Change your interest rate or loan term",
      "Cash-out options to access equity",
      "Break-even analysis before you proceed",
      "Closing costs apply; lifetime cost may increase",
      "State-specific rules may apply (including Texas)",
    ],
    idealFor: [
      "Homeowners evaluating a lower rate",
      "Borrowers who want to change their term",
      "Homeowners considering a cash-out refinance",
      "Borrowers planning to stay long enough to break even",
    ],
  },
  {
    slug: "home-equity-loans",
    title: "Home Equity Loans",
    accent: "Secured by your home",
    icon: "Map",
    category: "refinance",
    seoTitle: "Home Equity Loans & HELOCs | One Nine Homes",
    seoDescription:
      "Compare fixed-rate home equity loans, HELOCs, and cash-out refinances. Understand secured-debt risk, Texas rules, and which product fits your goal.",
    disclaimer:
      "Home equity loans, HELOCs, and cash-out refinances are secured by your home — your home is at risk if you cannot repay. Available products vary by lender and state. Texas has specific rules for home equity lending. Closing costs, appraisal, and income verification apply. Prepayment penalties vary by lender and program. All loans subject to credit approval and underwriting.",
    active: true,
    description:
      "Fixed-rate home equity loans, HELOCs, and cash-out refinances — secured by your home. Product availability varies.",
    overview:
      "Home equity lending lets you borrow against the equity in your home. The main options are a fixed-rate home equity loan (a lump sum with a fixed rate and term), a home equity line of credit (a HELOC, which is a revolving line), and a cash-out refinance (which replaces your first mortgage with a larger one). All three are secured by your home, which means your home is at risk if you cannot repay. Texas has specific rules for home equity lending. We'll confirm which products are available to you and explain the tradeoffs.",
    benefits: [
      "Fixed-rate home equity loan option (lump sum)",
      "HELOC option (revolving line) where available",
      "Cash-out refinance option (replaces first mortgage)",
      "Secured by your home — home is at risk if unpaid",
      "Texas-specific rules may apply",
    ],
    idealFor: [
      "Homeowners with substantial equity",
      "Borrowers who understand secured-debt risk",
      "Homeowners comparing loan vs. HELOC vs. cash-out",
      "Borrowers whose goals justify the risk",
    ],
  },

  // ============================================================
  // INVESTOR / SELF-EMPLOYED
  // ============================================================
  {
    slug: "dscr-loans",
    title: "DSCR Loans",
    accent: "Qualify on cash flow",
    icon: "Building2",
    category: "investor",
    seoTitle: "DSCR Loans for Investment Property | One Nine Homes",
    seoDescription:
      "Investment-property financing based on the property's debt service coverage ratio (DSCR) rather than personal income. Non-QM; rates and terms vary by lender.",
    disclaimer:
      "DSCR loans are non-QM products for investment properties and are not government-insured. Qualification is based on the property's debt service coverage ratio and lender-specific guidelines. Rates, terms, prepayment penalties, and documentation vary by lender. All loans subject to credit approval and underwriting.",
    active: true,
    description:
      "Investment-property financing that qualifies on the property's rental cash flow rather than your personal income. Non-QM.",
    overview:
      "A DSCR loan qualifies an investment property based on its debt service coverage ratio — the property's rental income relative to its mortgage payment. These are non-QM products, not government-insured, and guidelines vary by lender. DSCR loans can be a fit for real estate investors who want to scale without relying on W-2 income documentation, but rates, reserves, and prepayment terms should be reviewed carefully for each program.",
    benefits: [
      "Qualifies on property cash flow, not personal income",
      "Non-QM product; not government-insured",
      "Guidelines, rates, and terms vary by lender",
      "Prepayment penalties may apply depending on program",
      "Available for certain investment property types",
    ],
    idealFor: [
      "Real estate investors with cash-flowing property",
      "Self-employed borrowers with strong property income",
      "Investors buying rental property",
      "Borrowers whose income documentation doesn't fit conventional guidelines",
    ],
  },
  {
    slug: "bank-statement-loans",
    title: "Bank Statement Loans",
    accent: "Self-employed friendly",
    icon: "FileText",
    category: "investor",
    seoTitle: "Bank Statement Loans for Self-Employed | One Nine Homes",
    seoDescription:
      "Qualify using bank statements instead of tax returns. Non-QM product for self-employed borrowers. Documentation, rates, and terms vary by lender.",
    disclaimer:
      "Bank statement loans are non-QM products. Income is documented through bank statements rather than tax returns. Statement period requirements, rates, terms, and prepayment penalties vary by lender. All loans subject to credit approval and underwriting.",
    active: true,
    description:
      "Qualify using bank statements instead of tax returns — a non-QM option for self-employed borrowers and business owners.",
    overview:
      "Bank statement loans are non-QM products that let self-employed borrowers document income through bank statements rather than tax returns. Statement periods (commonly 12 or 24 months), eligible account types, and calculation methods vary by lender. These are not government-insured, and rates and terms vary — we'll help you compare programs and gather the statements each lender requires.",
    benefits: [
      "Income documented with bank statements",
      "Non-QM product; not government-insured",
      "Statement periods and calculation methods vary by lender",
      "Rates and terms vary by lender",
      "Available for purchase and refinance",
    ],
    idealFor: [
      "Self-employed borrowers",
      "Business owners whose tax returns understate income",
      "1099 contractors and freelancers",
      "Borrowers who qualify for non-QM programs",
    ],
  },
  {
    slug: "itin-loans",
    title: "ITIN Loans",
    accent: "File with an ITIN",
    icon: "Landmark",
    category: "investor",
    seoTitle: "ITIN Mortgages for Borrowers Without an SSN | One Nine Homes",
    seoDescription:
      "Non-QM mortgage financing for borrowers who file taxes with an ITIN. Documentation, down payment, and eligibility vary by lender.",
    disclaimer:
      "ITIN loans are non-QM products. Additional documentation and larger down payment requirements typically apply, and guidelines vary by lender. Rates, terms, and prepayment penalties vary. All loans subject to credit approval and underwriting.",
    active: true,
    description:
      "Non-QM mortgage financing for borrowers who file taxes with an Individual Taxpayer Identification Number (ITIN).",
    overview:
      "ITIN loans are non-QM products designed for borrowers who file taxes with an ITIN rather than a Social Security Number. Down payment, documentation, and income verification requirements vary by lender — typically larger down payments and additional documentation apply. We'll walk you through what each program requires so you know exactly what to expect.",
    benefits: [
      "Financing for borrowers who file with an ITIN",
      "Non-QM product; not government-insured",
      "Documentation and down payment vary by lender",
      "Available for purchase and refinance",
      "Access to ITIN-friendly wholesale lenders",
    ],
    idealFor: [
      "Borrowers who file taxes with an ITIN",
      "Mixed-status families buying a home",
      "Self-employed ITIN borrowers",
      "Investors using ITIN documentation",
    ],
  },
  {
    slug: "non-qm-loans",
    title: "Non-QM Loans",
    accent: "Outside QM guidelines",
    icon: "Activity",
    category: "investor",
    seoTitle: "Non-QM Loans — Flexible Income Documentation | One Nine Homes",
    seoDescription:
      "Non-QM mortgages for borrowers whose income doesn't fit conventional guidelines. Not Qualified Mortgages; different consumer protections apply.",
    disclaimer:
      "Non-QM loans are not Qualified Mortgages under the Ability-to-Repay rule and may carry higher rates and different consumer protections than QM loans. Review all loan terms carefully. Rates, terms, and prepayment penalties vary by lender. All loans subject to credit approval and underwriting.",
    active: true,
    description:
      "Flexible-documentation mortgages that fall outside the Qualified Mortgage rule. Different consumer protections apply.",
    overview:
      "Non-QM loans are mortgages that fall outside the Qualified Mortgage rule, which means they can consider income scenarios that conventional loans can't — self-employed, investor, and asset-based situations. Because they are not QMs, they may carry higher rates and different consumer protections, and terms vary by lender. Review every loan term carefully and compare across programs before proceeding.",
    benefits: [
      "Flexible income documentation options",
      "Not Qualified Mortgages — different consumer protections apply",
      "Rates and terms vary by lender",
      "Asset-based and alternative-documentation programs available",
      "Available for purchase and refinance",
    ],
    idealFor: [
      "Self-employed borrowers",
      "Investors with complex income",
      "Borrowers with recent credit events",
      "Borrowers whose income doesn't fit conventional guidelines",
    ],
  },
  {
    slug: "investment-property-loans",
    title: "Investment Property Loans",
    accent: "For rental properties",
    icon: "Building2",
    category: "investor",
    seoTitle: "Investment Property Financing | One Nine Homes",
    seoDescription:
      "Financing for rental properties, short-term rentals, and portfolio growth. Conventional and non-QM options available; guidelines vary by lender.",
    disclaimer:
      "Investment property loans typically require larger down payments and reserves than primary residences, and guidelines vary by lender and program. Some programs are non-QM and not government-insured. Rates, terms, and prepayment penalties vary. All loans subject to credit approval and underwriting.",
    active: true,
    description:
      "Financing for rental properties, short-term rentals, and portfolio growth. Conventional and non-QM options available.",
    overview:
      "Investment property loans finance residential rental property — long-term rentals, short-term rentals, and portfolio growth. Guidelines vary significantly between conventional investor loans and non-QM programs like DSCR. Down payment, reserves, and documentation requirements are typically higher than for a primary residence. We'll compare options so you can choose the structure that fits your strategy.",
    benefits: [
      "Conventional and non-QM options available",
      "Financing for long-term and short-term rentals",
      "Down payment and reserve requirements vary by program",
      "Portfolio-growth guidance",
      "Rates and terms vary by lender",
    ],
    idealFor: [
      "Real estate investors",
      "Landlords growing a rental portfolio",
      "Short-term rental hosts",
      "Buyers purchasing a second property",
    ],
  },

  // ============================================================
  // SPECIALTY
  // ============================================================
  {
    slug: "construction-loans",
    title: "Construction Loans",
    accent: "Build from the ground up",
    icon: "FileText",
    category: "specialty",
    seoTitle: "Construction & Renovation Loans | One Nine Homes",
    seoDescription:
      "Draw-based construction financing for new builds and major renovations. Draw schedules, inspections, and timelines apply; terms vary by lender.",
    disclaimer:
      "Construction loans involve draw schedules, inspections, and stricter timelines. Terms and eligibility vary by lender and program. All loans subject to credit approval and underwriting.",
    active: true,
    description:
      "Draw-based construction financing for new builds and major renovations.",
    overview:
      "A construction loan funds the building of a home in stages, releasing money as work is completed and inspected. Draw schedules, inspection requirements, and timelines vary by lender and program. Some construction loans convert to permanent financing at completion; others require a separate refinance. We'll help you line up the draw schedule and understand the requirements before you break ground.",
    benefits: [
      "Draw-based financing for new construction",
      "Interest-only during the build in some cases",
      "May convert to permanent financing at completion",
      "Builder and inspection requirements apply",
      "Single-close and two-close options (varies by lender)",
    ],
    idealFor: [
      "Buyers building a custom home",
      "Investors developing new property",
      "Homeowners rebuilding after a loss",
      "Buyers who want to control the build process",
    ],
  },
  {
    slug: "rehab-loans",
    title: "Rehab Mortgage Loans",
    accent: "Purchase + renovation",
    icon: "FileText",
    category: "specialty",
    seoTitle: "Rehab & Renovation Mortgages | One Nine Homes",
    seoDescription:
      "Purchase or refinance and include renovation costs in one loan. After-improved value, draw schedules, and contractor rules apply; eligibility varies by program.",
    disclaimer:
      "Rehab loans are available in several forms, including FHA 203(k), conventional renovation, and investor rehab programs. Eligibility, eligible improvements, after-improved-value calculations, draw schedules, and contractor requirements vary by program. Not all properties or renovations qualify. All loans subject to credit approval and underwriting.",
    active: true,
    description:
      "Purchase or refinance and include renovation costs in one loan. Eligibility and eligible improvements vary by program.",
    overview:
      "Rehab loans bundle the purchase price (or existing loan balance) and a renovation budget into one mortgage. There are several types — FHA 203(k), conventional renovation loans, and investor rehab programs — and each has its own rules for eligible improvements, after-improved value, draw schedules, and contractor requirements. Not every renovation or property qualifies, and investor eligibility differs by program. We'll confirm which program fits your project before you apply.",
    benefits: [
      "One loan for purchase or refinance plus renovation",
      "Multiple program types (FHA 203(k), conventional, investor)",
      "After-improved value and draw schedules apply",
      "Contractor requirements vary by program",
      "Not all properties or renovations qualify",
    ],
    idealFor: [
      "Buyers of fixer-upper homes",
      "Investors adding value before renting or selling",
      "Homeowners planning a major remodel",
      "Borrowers whose project fits a rehab program",
    ],
  },
];

export const loanSlugs = loanPrograms
  .filter((p) => p.active)
  .map((p) => ({ slug: p.slug }));

export function getLoanProgram(slug: string) {
  return loanPrograms.find((p) => p.slug === slug);
}

export const loanCategories: Record<
  LoanCategory,
  { label: string; description: string; programs: LoanProgram[] }
> = {
  buy: {
    label: "Buying a Home",
    description: "Purchase financing for primary residences.",
    programs: loanPrograms.filter((p) => p.category === "buy" && p.active),
  },
  refinance: {
    label: "Refinancing",
    description: "Lower your rate, change your term, or access equity.",
    programs: loanPrograms.filter(
      (p) => p.category === "refinance" && p.active,
    ),
  },
  investor: {
    label: "Investor & Self-Employed",
    description:
      "DSCR, bank statement, ITIN, and non-QM programs for unique income.",
    programs: loanPrograms.filter(
      (p) => p.category === "investor" && p.active,
    ),
  },
  specialty: {
    label: "Specialty Programs",
    description: "Construction and renovation financing.",
    programs: loanPrograms.filter(
      (p) => p.category === "specialty" && p.active,
    ),
  },
};

export const globalLoanDisclaimer =
  "All loans subject to credit approval, underwriting, and property appraisal. Rates, terms, and program availability vary by lender and state. Non-QM products are not government-insured and may carry different consumer protections. One Nine Homes does not originate loans in states where it is not licensed.";

// FIXED: removed the "…{program.title.toLowerCase()} option" auto-generated
// phrasing that the audit flagged as awkward ("conventional loans option",
// "fha loans option", etc.). Step 2 now refers to "your loan program" generically.
export function programSteps(program: LoanProgram) {
  return [
    {
      step: 1,
      title: "Talk with Ray",
      description:
        "A free consultation to understand your goals, budget, and timeline — online, over the phone, or by email.",
    },
    {
      step: 2,
      title: "Get your PreQual",
      description:
        "We help you determine what you can afford and match you to a loan program that fits your profile and goals.",
    },
    {
      step: 3,
      title: "Close with confidence",
      description:
        "We walk you through every detail — from application to closing.",
    },
  ];
}

// ============================================================
// TESTIMONIALS
// Each quote is tagged with the product it was given about, so a refinance
// quote never appears on a VA, ITIN, Non-QM, Construction or DSCR page.
// Chavi to confirm written permission is on file for each named reviewer.
// ============================================================
type Testimonial = { name: string; text: string; programs: string[] | "any" };

const testimonials: Testimonial[] = [
  {
    name: "Lauren R. Law — Business Woman",
    text: "Mr. Corado and his team I worked with on my Refinance were very helpful and knowledgeable if I had any questions. They made the experience smooth with as little stress as possible.",
    programs: ["refinance"],
  },
  {
    name: "Maureen Ringenoldus — IT Programmer",
    text: "I want to personally thank you and others who worked to facilitate our refinance closing. You stayed on top of every detail.",
    programs: ["refinance"],
  },
  {
    // Not product-specific, so it may appear on any program page.
    name: "Ruben S. Salomon Lopez — Delivery Driver",
    text: "Everything was very professional. Thank you Mr. Corado!",
    programs: "any",
  },
];

export const TESTIMONIAL_DISCLOSURE =
  "Testimonials reflect the experience of individual clients and are not a guarantee of future results. Your experience may differ.";

/**
 * Quotes about this program, or the general quote when there are none.
 * `general` lets the page label it, so it never reads as a review of a
 * product the client may not have used.
 */
export function programTestimonials(program: LoanProgram): {
  quotes: Testimonial[];
  general: boolean;
} {
  const specific = testimonials.filter(
    (t) => t.programs !== "any" && t.programs.includes(program.slug),
  );
  if (specific.length) return { quotes: specific, general: false };
  return {
    quotes: testimonials.filter((t) => t.programs === "any"),
    general: true,
  };
}
