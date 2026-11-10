// app/data/loanPrograms.ts

export type LoanProgram = {
  slug: string;
  title: string;
  accent: string;       // small uppercase kicker
  icon: "Home" | "Shield" | "Landmark" | "Building2" | "RefreshCw" | "FileText" | "Activity" | "Map";
  description: string;  // short, for cards
  overview: string;     // long, for detail page
  benefits: string[];
  idealFor: string[];
};

export const loanPrograms: LoanProgram[] = [
  {
    slug: "conventional-loans",
    title: "Conventional Loans",
    accent: "Freddie Mac · Fannie Mae",
    icon: "Home",
    description:
      "Flexible fixed and adjustable conventional loans backed by Freddie Mac and Fannie Mae — ideal for buyers with solid credit and steady income.",
    overview:
      "Conventional loans are not government-insured, which often means more flexibility and competitive pricing. We compare Freddie Mac and Fannie Mae products side by side so you get the lowest rate your profile qualifies for — with terms designed around your goals.",
    benefits: [
      "Backed by Freddie Mac and Fannie Mae",
      "Fixed-rate and ARM options available",
      "Competitive rates for strong credit profiles",
      "No prepayment penalty — pay once or multiple times a month",
      "Quick turnaround — we make our closing deadlines",
    ],
    idealFor: [
      "First-time homebuyers with steady income",
      "Buyers putting 3–20% down",
      "Homeowners looking to refinance at a lower rate",
      "Borrowers who want predictable fixed payments",
    ],
  },
  {
    slug: "fha-loans",
    title: "FHA Loans",
    accent: "Government-backed",
    icon: "Shield",
    description:
      "Government-insured FHA loans with lower down payments and more forgiving credit requirements — a strong path to your first home.",
    overview:
      "FHA loans are insured by the Federal Housing Administration, which lets lenders offer more accessible terms. They're a great fit if you're buying your first home, rebuilding credit, or working with a smaller down payment.",
    benefits: [
      "Lower down payment requirements",
      "More flexible credit guidelines",
      "Government-insured for added lender confidence",
      "Available for purchase and refinance",
      "Guidance for first-time homebuyers",
    ],
    idealFor: [
      "First-time homebuyers",
      "Borrowers rebuilding credit",
      "Buyers with limited savings for a down payment",
      "Families upgrading to a larger home",
    ],
  },
  {
    slug: "va-home-loans",
    title: "VA Home Loans",
    accent: "For those who served",
    icon: "Landmark",
    description:
      "VA loans for veterans, active-duty service members, and eligible families — often with zero down payment and no monthly mortgage insurance.",
    overview:
      "VA loans honor your service with some of the most favorable terms available. We walk you through eligibility, entitlement, and the Certificate of Eligibility so you can move forward with confidence.",
    benefits: [
      "Zero down payment for eligible borrowers",
      "No monthly mortgage insurance premium",
      "Competitive interest rates",
      "Reusable entitlement for future purchases",
      "Expert help with your Certificate of Eligibility",
    ],
    idealFor: [
      "Veterans and active-duty service members",
      "Surviving spouses of eligible service members",
      "National Guard and Reserve members",
      "Buyers who want to preserve cash reserves",
    ],
  },
  {
    slug: "jumbo-loans",
    title: "Jumbo Loans",
    accent: "Above conforming limits",
    icon: "Building2",
    description:
      "Financing for higher-value homes above conforming loan limits — with fixed and ARM options tailored to your financial picture.",
    overview:
      "When the home you want exceeds conforming loan limits, a jumbo loan keeps your plans on track. We structure jumbo financing around your income, assets, and long-term goals so you can close with confidence.",
    benefits: [
      "Financing above conforming loan limits",
      "Fixed and adjustable-rate options",
      "Competitive pricing for qualified borrowers",
      "Purchase and refinance available",
      "Personalized underwriting guidance",
    ],
    idealFor: [
      "Buyers of higher-value homes",
      "Real estate investors growing a portfolio",
      "Homeowners refinancing a luxury property",
      "Borrowers with strong assets and income",
    ],
  },
  {
    slug: "fixed-rate-frm-loans",
    title: "Fixed-Rate Mortgages (FRM)",
    accent: "Predictable payments",
    icon: "Home",
    description:
      "Lock in your rate for the life of the loan with a conventional fixed-rate mortgage — predictable payments, no surprises.",
    overview:
      "A fixed-rate mortgage keeps your principal and interest payment the same for the entire term. It's the simplest way to plan a budget around homeownership, and it pairs well with our no-prepayment-penalty policy.",
    benefits: [
      "Rate locked for the life of the loan",
      "Predictable monthly principal and interest",
      "No prepayment penalty",
      "Available in 15-, 20-, and 30-year terms",
      "Ideal for long-term owners",
    ],
    idealFor: [
      "Buyers planning to stay in their home long-term",
      "Borrowers who value payment stability",
      "Anyone refinancing out of an ARM",
      "First-time and repeat buyers alike",
    ],
  },
  {
    slug: "adjustable-rate-arm-loans",
    title: "Adjustable-Rate Mortgages (ARM)",
    accent: "Fixed & ARM products",
    icon: "Activity",
    description:
      "Start with a lower introductory rate and flexible terms — a smart fit if you plan to move, refinance, or invest short-term.",
    overview:
      "ARMs begin with a fixed introductory period and then adjust periodically. They're a useful tool when your plans have a shorter horizon or you expect rates to shift. We'll map out every adjustment so there are no surprises.",
    benefits: [
      "Lower introductory interest rate",
      "Custom solutions to fit your needs",
      "Fixed period before any adjustment",
      "Strong fit for short-term ownership",
      "Clear disclosure of adjustment caps",
    ],
    idealFor: [
      "Buyers planning to move within a few years",
      "Investors seeking lower initial payments",
      "Borrowers who expect to refinance",
      "Anyone wanting flexible rate structures",
    ],
  },
  {
    slug: "refinance",
    title: "Refinance Mortgage Loans",
    accent: "Lower rate · Cash out",
    icon: "RefreshCw",
    description:
      "Refinance to lower your rate, shorten your term, or tap equity for home improvements, debt payoff, and life goals.",
    overview:
      "Whether you want a lower rate, a shorter term, or cash out to fund a goal, refinancing can reshape your mortgage. We'll compare your current loan against today's options and show exactly what you'd save.",
    benefits: [
      "Lower your interest rate",
      "Shorten or restructure your term",
      "Cash-out options for equity needs",
      "No prepayment penalty",
      "Streamlined application — online, phone, or email",
    ],
    idealFor: [
      "Homeowners with a higher current rate",
      "Borrowers wanting to pay off debt",
      "Families funding home improvements",
      "Investors repositioning a property",
    ],
  },
  {
    slug: "home-equity-loans",
    title: "Home Equity Loans",
    accent: "Leverage your equity",
    icon: "Map",
    description:
      "Turn the equity you've built into cash for renovations, tuition, travel, a small business, or growing your family.",
    overview:
      "Your home is more than a place to live — it's a financial asset. A home equity loan lets you access your equity at a fixed rate so you can fund the goals that matter, from a kitchen remodel to launching a business.",
    benefits: [
      "Access the equity you've built",
      "Fixed-rate, predictable repayment",
      "No prepayment penalty — pay once or multiple times a month",
      "Fund home improvements or life goals",
      "Secure process with internal checkpoints",
    ],
    idealFor: [
      "Homeowners planning renovations",
      "Families funding college or study abroad",
      "Aspiring small business owners",
      "Anyone consolidating higher-interest debt",
    ],
  },
  {
    slug: "rehab-loans",
    title: "Rehab Mortgage Loans",
    accent: "Buy · Fix · Live",
    icon: "FileText",
    description:
      "Finance the purchase and the renovation in a single loan — perfect for fixer-uppers and homes that need a personal touch.",
    overview:
      "A rehab loan bundles your purchase price and renovation budget into one mortgage, so you can buy the home you want and shape it into the home you love — without juggling a second loan.",
    benefits: [
      "One loan for purchase and repairs",
      "Add a pool, remodel a kitchen, add a bathroom",
      "Financing based on post-renovation value",
      "Fewer closings, less paperwork",
      "Expert guidance from application to closing",
    ],
    idealFor: [
      "Buyers of fixer-upper homes",
      "Investors adding value before renting or selling",
      "Homeowners planning a major remodel",
      "Families customizing a home to fit their life",
    ],
  },
];

export const loanSlugs = loanPrograms.map((p) => ({ slug: p.slug }));

export function getLoanProgram(slug: string) {
  return loanPrograms.find((p) => p.slug === slug);
}

// Three-step process — the site's purchase process, condensed per program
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
        `We help you determine what you can afford and match you to the right ${program.title.toLowerCase()} option.`,
    },
    {
      step: 3,
      title: "Close with confidence",
      description:
        "We make our closing deadlines and walk you through every detail — from application to keys in hand.",
    },
  ];
}

// A real testimonial pulled from raycorado.com, varied per program
const testimonials = [
  {
    name: "Lauren R. Law — Business Woman",
    text:
      "Mr. Corado and his team I worked with on my Refinance were very helpful and knowledgeable if I had any questions. They made the experience smooth with as little stress as possible.",
  },
  {
    name: "Ruben S. Salomon Lopez — Delivery Driver",
    text:
      "Everything was very professional. Thank you Mr. Corado!",
  },
  {
    name: "Maureen Ringenoldus — IT Programmer",
    text:
      "I want to personally thank you and others who worked to facilitate our refinance closing. You stayed on top of every detail.",
  },
];

export function programTestimonial(program: LoanProgram) {
  // Deterministic mapping so each program consistently shows one testimonial
  const index = loanPrograms.findIndex((p) => p.slug === program.slug);
  return testimonials[index % testimonials.length];
}