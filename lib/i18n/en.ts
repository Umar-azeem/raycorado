import {
  LOGO_ALT,
  RATE_DISCLAIMER,
  SMS_CONSENT_TEXT,
  licensedStatesText,
  siteConfig,
} from "@/lib/site";
import { CONTACT_ERRORS } from "@/lib/contact";
import { TESTIMONIAL_DISCLOSURE } from "@/app/data/loanPrograms";

// All English page text. es.ts has the same keys in Spanish; TypeScript fails
// the build if one is missing. <a>…</a>-style tags mark links (see rich.tsx).
export const en = {
  common: {
    language: "Language",
    logoAlt: LOGO_ALT as string,
    ogAlt: `${siteConfig.name} – Ray Corado, Mortgage Advisor`,
    applyNow: "Apply Now",
    viewLoanPrograms: "View Loan Programs",
    learnMore: "Learn more",
    call: "Call",
    office: "Office",
    licensedIn: "Licensed in",
    poweredBy: "Powered by",
    privacyPolicy: "Privacy Policy",
    termsOfUse: "Terms of Use",
    equalHousing: "Equal Housing Opportunity",
    lastUpdated: "Last updated:",
    tagline: siteConfig.tagline as string,
    hours: siteConfig.hours as readonly string[],
    smsConsent: SMS_CONSENT_TEXT,
    rateDisclaimer: RATE_DISCLAIMER,
    award: {
      alt: siteConfig.award.alt as string,
      barShort: "D Magazine Best Mortgage Professional 2026",
      bar: siteConfig.award.bar as string,
      footer: siteConfig.award.footer as string,
      footnote: siteConfig.award.footnote as string,
    },
  },

  meta: {
    home: { title: siteConfig.name as string, description: siteConfig.description as string },
    about: {
      title: "About Ray Corado",
      description:
        "Meet Ray Corado, Branch Manager and Loan Originator at One Nine Homes, powered by West Capital Lending. 20+ years in mortgage and banking, bilingual service, and access to multiple wholesale lenders.",
    },
    contact: {
      title: "Contact One Nine Homes",
      description:
        "Talk with Ray Corado about buying, refinancing or investing. Call +1 (972) 608-3563 or send a message for a free consultation.",
    },
    loanPrograms: {
      title: "Loan Programs",
      description:
        "Explore mortgage programs designed around your goals — conventional, FHA, VA, jumbo, refinance, home equity, DSCR, bank statement, ITIN, non-QM, investment property, construction and rehab loans.",
    },
    privacy: {
      title: "Privacy Policy",
      description:
        "Learn how One Nine Homes collects, uses, and protects your personal information, including SMS messaging disclosures.",
    },
    terms: {
      title: "Terms of Use",
      description: `Terms of Use for the ${siteConfig.name} website, including SMS messaging terms.`,
    },
    disclosures: {
      title: "Disclosures",
      description: `Licensing disclosures and the Texas consumer complaint and recovery fund notice for ${siteConfig.name}.`,
    },
    notFound: { title: "Page not found" },
  },

  nav: {
    home: "Home",
    about: "About",
    loanPrograms: "Loan Programs",
    contact: "Contact",
    mortgageOptions: "Mortgage options",
    viewAll: "View all loan programs →",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    mobileNav: "Mobile navigation",
  },

  footer: {
    quickLinks: "Quick Links",
    disclosures: "Disclosures & Texas Notice",
    connect: "Connect with us",
    verify:
      "Verify licensing at <nmls>NMLS Consumer Access (nmlsconsumeraccess.org)</nmls>. Texas consumers: see our <texas>Texas complaint and recovery fund notice</texas>.",
    poweredBy: "powered by",
    equalHousingAlt: "Equal Housing Opportunity logo",
    rights: "All rights reserved.",
  },

  notFound: {
    eyebrow: "Error 404",
    title: "We couldn't find that page.",
    body: "The link may be old or mistyped. These will get you back on track:",
  },

  home: {
    hero: {
      imageAlt: "Mortgage broker and client reviewing home loan options",
      portraitAlt: "Ray Corado, mortgage advisor",
      freeConsultation: "Free Consultation",
      title: "Mortgage Solutions Built Around Your Goals",
      body: "From your first home to your next investment property, Ray Corado helps you compare lending options with clear guidance, creative loan structuring, and more than 20 years of mortgage and banking experience.",
      points: [
        "Buying your first home? We can work with your existing realtor or recommend one.",
        "Paying off debt or improving your home? We can help you evaluate options to use your home equity responsibly.",
        "From first homes to investment properties, we help you compare lending options with clear guidance.",
      ],
      talk: "Talk With Ray",
      disclaimer:
        "All loans subject to credit approval, underwriting, and program availability. Equal Housing Opportunity.",
    },
    offer: {
      title: "Restoring Hope in <hl>Homeownership</hl>",
      body: "Let us partner with you in purchasing your first home. We can work with your existing realtor or recommend one.",
      carousel: "What we offer",
      carouselRole: "carousel",
      slideRole: "slide",
      slideOf: "{n} of {total}",
      previous: "Previous slide",
      next: "Next slide",
      select: "Select slide",
      goTo: "Go to slide {n}: {title}",
      slides: [
        {
          title: "Seamless Home Financing",
          description:
            "With over 20 years of experience, Ray Corado and his team help you navigate the complex world of mortgage financing — from first-time homebuyers to seasoned real estate investors.",
          details: [
            "Expert guidance with your needs in mind",
            "Competitive rates & favorable terms",
            "Background in financial analysis & accounting",
            "Free consultation — +1 (972) 608-3563",
          ],
          imageAlt: "Model house and keys on a table while two people shake hands",
        },
        {
          title: "Loan Programs That Fit",
          description:
            "We work with you every step of the way to find the best loan options — whether you're purchasing your first home or leveraging equity as an investor.",
          details: [
            "Conventional Loans — Freddie Mac, Fannie Mae",
            "Government Loans — FHA & VA",
            "Competitive rates — Fixed & ARM products",
            "Clear timelines and regular updates",
          ],
          imageAlt: "Modern white two-story homes with large windows",
        },
        {
          title: "A Simple Purchase Process",
          description:
            "Buying a home should feel manageable. We guide you through a clear, organized process from first conversation to keys in hand.",
          details: [
            "01 — Get a PreQual Letter & know your budget",
            "02 — Choose Your Home with your realtor or ours",
            "03 — Make the Offer — we support your financing",
            "04 — Close and get your keys",
          ],
          imageAlt: "Smiling family of four sitting together on a sofa",
        },
        {
          title: "Leverage the Equity in Your Home",
          description:
            "Whether it's paying off debt or performing home improvements, leverage the equity in your home to achieve your goals — your next financial goal starts here.",
          details: [
            "Home Improvement — pool, kitchen, or bathroom",
            "Studying Abroad — fund college or your master's",
            "Travels & Vacation — get some well-deserved rest",
            "Small Business, Baby & Adoption — grow your family",
          ],
          imageAlt: "Bright open-plan office with desks and chairs",
        },
      ],
      trust: [
        "Competitive Rates",
        "Clear Timelines",
        "Secure Process",
        "Licensed in 11 States",
      ],
      cta: "Get Your Free Consultation",
      orCall: "Or call",
    },
    programs: {
      eyebrow: "Our Loan Programs",
      title: "Find the right mortgage for you",
      body: "With over 20 years of experience, we help first-time homebuyers and seasoned investors find the right loan — with expert guidance, competitive rates, and a commitment to your success.",
      learnMoreAbout: "Learn more about {name}",
    },
    // Card labels, by slug (home and About pages)
    programCards: {
      frm: "Conventional Fixed Rate Mortgages (FRM)",
      arm: "Adjustable Rate Mortgages (ARM)",
      "dscr-loans": "DSCR Loans",
      "bank-statement-loans": "Bank Statement Loans (BSL)",
      refinance: "Refinance Mortgage Loans",
      "fha-loans": "FHA Mortgage Loans",
      "va-home-loans": "VA Mortgage Loans",
      "jumbo-loans": "Jumbo Loans",
      "home-equity-loans": "Home Equity Loans",
      "rehab-loans": "Rehab Mortgage Loans",
    },
    whatWeDo: {
      eyebrow: "What we do",
      title: "Clarity for the complicated.",
      items: [
        {
          title: "Tailored Loan Structuring",
          description:
            "We break down complex mortgage products into simple, side-by-side options so you can compare terms with confidence.",
          imageAlt: "Laptop showing charts on a conference table at night",
        },
        {
          title: "Market-Driven Guidance",
          description:
            "Our advisors track rate trends and lending shifts daily, translating them into timing advice that actually helps you.",
          imageAlt: "Two people reviewing mortgage papers beside a model house and calculator",
        },
        {
          title: "Streamlined Approvals",
          description:
            "From pre-qualification to closing, we simplify the paperwork and keep your application moving without the runaround.",
          imageAlt: "Handshake between a model house and a signed contract",
        },
      ],
    },
    journey: {
      title: "Ready to start your journey?",
      body: "Let us help you navigate the mortgage process with confidence.",
    },
    faq: {
      eyebrow: "Good questions welcome",
      title: "Let's clear things up.",
      body: "Still wondering? That's what we're here for. Reach out and we'll talk it through.",
      items: [
        {
          q: "How much home can I afford?",
          a: "Your comfort zone depends on income, debts, down payment, credit, taxes, insurance, and your goals. We look at the full picture before recommending a path.",
        },
        {
          q: "How much should I put down?",
          a: "There is no one-size-fits-all answer. Some programs allow a lower down payment, while putting more down can reduce your monthly payment or mortgage insurance.",
        },
        {
          q: "Will checking rates hurt my credit?",
          a: "A conversation and a rough estimate do not require a hard credit inquiry. If you decide to move forward, we will explain every step before it happens.",
        },
        {
          q: "How long does the process take?",
          a: "Every loan is different, but our team keeps the process organized with clear milestones and proactive communication from application through closing.",
        },
      ],
    },
  },

  calculator: {
    badge: "Quick estimate",
    title: "See your monthly picture.",
    intro:
      "Adjust the numbers to explore an estimated principal and interest payment, plus how your balance and equity build over time.",
    homePrice: "Home price",
    downPayment: "Down payment",
    interestRate: "Interest rate (%)",
    sampleRate: "Sample rate, not an offer",
    loanTerm: "Loan term",
    years: "{n} years",
    rateHelp: "Enter a rate between {min}% and {max}%.",
    rateInvalid: "The estimate is still using {rate}%.",
    veteran: "I'm a veteran or service member",
    vaNote:
      "VA loans typically allow 0% down and have no monthly mortgage insurance, so this estimate removes it. The one-time VA funding fee is not included.",
    vaFeeSame: "Estimated fee at this down payment: {fee} ({pct}% of the loan). Some veterans are exempt.",
    vaFeeSplit:
      "Estimated fee at this down payment: {fee} ({pct}%) for first use, or {fee2} ({pct2}%) after first use. Some veterans are exempt.",
    estimatedPayment: "Estimated monthly payment",
    withPmi: "Principal, interest & estimated PMI",
    withoutPmi: "Principal & interest, before taxes and insurance",
    principalInterest: "Principal & interest",
    estPmi: "Est. PMI",
    loanAmount: "Loan amount",
    balanceTitle: "Balance vs. total interest over time",
    yearShort: "Yr {n}",
    remainingBalance: "Remaining balance",
    cumulativeInterest: "Cumulative interest",
    lifetimeTitle: "What you'll actually pay, over the life of the loan",
    principalLower: "principal",
    principal: "Principal",
    totalInterest: "Total interest",
    cta: "Get a personalized quote",
    disclaimer:
      "Estimates are for illustration only and do not include property taxes, homeowners insurance, HOA fees, or the VA funding fee. Rates shown are examples, not an offer of credit, and may change or not be available at commitment or closing. All loans subject to credit approval.",
  },

  about: {
    heroPortraitAlt: "Ray Corado, Branch Manager and Loan Originator at One Nine Homes",
    heroTitle: "Your trusted partner in <hl>home financing.</hl>",
    eyebrow: "About One Nine Homes",
    title: "Your Loan Dream Team",
    body: "Welcome to One Nine Homes, powered by West Capital Lending — where your financial success is our top priority. As an experienced team of lending professionals, we are passionate about helping individuals achieve their financial goals through customized loan solutions.",
    whyEyebrow: "Why Choose Us",
    whyTitle: "Seamless home financing with your needs in mind.",
    why: [
      { title: "Tailored Loan Solutions", body: "We work closely with you to identify the right loan product that meets your financial objectives." },
      { title: "Competitive Rates", body: "We strive to offer competitive interest rates, keeping your monthly payments manageable." },
      { title: "Organized Approval Process", body: "We keep your application organized and moving, with clear next steps at every stage." },
      { title: "Transparent Communication", body: "We keep you informed throughout the entire loan process, answering any questions and providing regular updates." },
      { title: "Exceptional Customer Service", body: "Our friendly team is always available to provide support and guidance, even after your loan has been funded." },
    ],
    getStarted: "Get Started Today",
    licensedStates: "Licensed States",
    contactUs: "Contact Us",
    numbersEyebrow: "By the numbers",
    numbersTitle: "Why People Choose Us",
    // Real, verifiable proof points
    values: [
      { title: "D Magazine Best 2026", description: "Ray Corado was named a D Magazine Best Mortgage Professional in 2026." },
      { title: "20+ years", description: "More than two decades of banking and mortgage experience." },
      { title: "11 licensed states", description: "Licensed in AZ, CA, CO, FL, MD, MI, PA, TN, TX, VA and WA. NMLS #1848722." },
      { title: "Multiple wholesale lenders", description: "Access to a range of lenders and programs through West Capital Lending, NMLS #1566096." },
    ],
    programsBody: "Whether you're buying your first home or refinancing, we have a solution.",
    teamEyebrow: "Meet Your Loan Officer",
    teamTitle: "Experts you can trust",
    memberTitle: "Branch Manager & Loan Originator",
    memberBio:
      "Ray Corado brings more than 20 years of banking and mortgage experience to One Nine Homes, powered by West Capital Lending. As Branch Manager and Loan Originator, he helps buyers, refinancers, and real estate investors find financing through access to multiple wholesale lenders. Ray is bilingual and works closely with clients on investment-property and specialty loan scenarios. Named a D Magazine Best Mortgage Professional in 2026. Licensed in: AZ, CA, CO, FL, MD, MI, PA, TN, TX, VA, WA.",
    ctaBody:
      "Let One Nine Homes help you navigate the mortgage process with confidence. Contact us today and discover how we can help you reach your financial goals.",
  },

  loanPrograms: {
    eyebrow: "Explore your options",
    title: "Loan programs with a <hl>clear path.</hl>",
    all: "All loan programs",
    talk: "Talk with Ray",
    guidanceTitle: "Thoughtful guidance.",
    guidanceBody:
      "We'll explain the details before you make a decision, and we work to keep your closing on schedule.",
    closerLook: "A closer look",
    madeClear: "{title}, made clear.",
    fitEyebrow: "This may fit you if",
    fitTitle: "Built around real life.",
    processEyebrow: "A simpler process",
    processTitle: "From question to keys.",
    steps: [
      {
        title: "Talk with Ray",
        description:
          "A free consultation to understand your goals, budget, and timeline — online, over the phone, or by email.",
      },
      {
        title: "Get your PreQual",
        description:
          "We help you determine what you can afford and match you to a loan program that fits your profile and goals.",
      },
      {
        title: "Close with confidence",
        description:
          "We walk you through every detail — from application to closing.",
      },
    ],
    testimonialDisclosure: TESTIMONIAL_DISCLOSURE,
    /** Shown only where the quotes themselves are translated. */
    testimonialTranslated: "",
    startConversation: "Start a conversation",
  },

  contact: {
    eyebrow: "Get in touch",
    title: "Restoring hope in",
    titleHighlight: "homeownership.",
    body: "Let us partner with you in purchasing your first home — or leverage the equity in your home to achieve your goals. We make it look easy.",
    startEyebrow: "Start a conversation",
    startTitle: "Tell us what's <hl>next.</hl>",
    startBody:
      "With over 20 years of experience, we'll work with you every step of the way to find the best loan options and secure the most favorable terms.",
    call: "Call",
    text: "Text",
    email: "Email",
    schedule: "Schedule",
    followUs: "Follow us",
    sent: {
      eyebrow: "Message sent",
      title: "Thanks for reaching out.",
      body: "We received your message and will be in touch soon to continue the conversation.",
      appEyebrow: "One more step",
      appTitle: "Please press send in your email app.",
      appBody:
        "We opened your email app with your message filled in. It isn't sent until you press send. If nothing opened, call <phone></phone> or email <email></email>.",
      again: "Send another message",
    },
    form: {
      firstName: "First name *",
      firstNameHint: "John",
      lastName: "Last name *",
      lastNameHint: "Doe",
      email: "Email address *",
      emailHint: "john@example.com",
      phone: "Phone number *",
      intent: "What are you exploring? *",
      selectOne: "Select one",
      // Keys are the values sent with the inquiry: keep them in English.
      intents: {
        Purchase: "Buying a home",
        Refinance: "Refinancing",
        "Home Equity": "Home equity / cash-out",
        "FHA Loan": "FHA loan",
        "VA Loan": "VA loan",
        "Jumbo Loan": "Jumbo loan",
        "Investment Property": "Investment property",
        "Rehab Loan": "Rehab / renovation loan",
        "General Questions": "Not sure yet",
      },
      message: "Tell us a little more *",
      messageHint: "Tell us about your mortgage needs...",
      sensitive:
        "Please don't include Social Security, bank account, or document details in this form — we'll request those securely after we connect.",
      seeOur: "See our <privacy>Privacy Policy</privacy> and <terms>Terms of Use</terms>.",
      send: "Send my message",
      sending: "Sending...",
      secure: "Your information is transmitted securely.",
    },
    errors: CONTACT_ERRORS as Record<keyof typeof CONTACT_ERRORS, string>,
    sendFailed: "We couldn't send your message. Please call {phone} or email {email}.",
    /**
     * Messages for the browser's own "required field" bubbles. Browsers write
     * those in the visitor's system language; null leaves them alone.
     */
    fieldErrors: null as null | { required: string; select: string; email: string },
    // The email opened in the visitor's own app when sending isn't set up
    mail: {
      subject: "Website inquiry:",
      name: "Name",
      email: "Email",
      phone: "Phone",
      exploring: "Exploring",
      smsConsent: "SMS consent",
      yes: "Yes",
      no: "No",
    },
  },

  legal: {
    eyebrow: "Legal",
    questions: "Questions? Contact us",
    licensing: "Licensing",
  },

  terms: {
    smsTitle: "SMS messaging terms",
    smsIntro: "The SMS consent box on our contact form reads, word for word:",
    seePrivacy: "See our <a>Privacy Policy</a>.",
  },

  disclosures: {
    verify: "Verify licensing at <a>www.nmlsconsumeraccess.org</a>. Equal Housing Opportunity.",
    texasTitle: "Texas consumer complaint and recovery fund notice",
    texas1:
      "Consumers wishing to file a complaint against a company or a residential mortgage loan originator should complete and send a complaint form to the Texas Department of Savings and Mortgage Lending, 2601 North Lamar, Suite 201, Austin, Texas 78705. Complaint forms and instructions may be obtained from the department’s website at <a>www.sml.texas.gov</a>. A toll-free consumer hotline is available at 1-877-276-5550.",
    texas2:
      "The department maintains a recovery fund to make payments of certain actual out of pocket damages sustained by borrowers caused by acts of licensed residential mortgage loan originators. A written application for reimbursement from the recovery fund must be filed with and investigated by the department prior to the payment of a claim. For more information about the recovery fund, please consult the department’s website at www.sml.texas.gov.",
  },

  privacy: {
    title: "Your Privacy <hl>Matters</hl>",
    body: "Learn how One Nine Homes collects, uses, and protects your personal information.",
    updated: "December 15, 2026",
    readTerms: "Read our <a>Terms of Use</a>.",
    questionsTitle: "Have Questions?",
    questionsBody: "We're here to help. Contact us anytime for privacy-related concerns.",
    contactUs: "Contact Us",
    sections: {
      introduction: {
        title: "Introduction",
        content: "At One Nine Homes, your privacy is important to us. This Privacy Policy outlines how we collect, use, and protect your personal information, including any SMS disclosures as required by law. By using our website or services, you consent to the practices described in this policy.",
      },
      collect: {
        title: "Information We Collect",
        content: "We may collect personal information when you visit our website, fill out forms, or communicate with us. This may include:",
        list: [
          "Name",
          "Email address",
          "Phone number",
          "Any additional information provided through web forms",
        ],
      },
      use: {
        title: "How We Use Your Information",
        content: "Your information is used for the following purposes:",
        list: [
          "To provide and improve our services",
          "To contact you regarding your inquiries or transactions",
          "To send SMS messages about your inquiry, only if you check the SMS consent box",
        ],
        note: "SMS messages are sent only if you check the SMS consent box on our contact form. Consent is not a condition of purchase. Message frequency may vary.",
      },
      sms: {
        title: "SMS Disclosure",
        content: 'SMS messages are sent only to people who check the SMS consent box on our contact form and click "Send my message." That box reads, word for word:',
      },
      sharing: {
        title: "Third-Party Sharing",
        content: "We do not share your data with third parties for marketing or promotional purposes. If any data is shared with third parties, it will exclude text messaging opt-in data and consent. Text messaging opt-in data is not shared with third parties under any circumstances.",
      },
      rights: {
        title: "Your Rights",
        content: "You have the right to:",
        list: [
          "Access and request a copy of your personal data.",
          "Opt-out of SMS messaging at any time.",
          "Request corrections to your personal information.",
          "Request deletion of your personal data where legally permissible.",
        ],
      },
      security: {
        title: "Data Security",
        content: "We implement robust security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. We take pride in our internal system security checkpoints and protocols.",
      },
      updates: {
        title: "Privacy Policy Updates",
        content: "This policy may be updated periodically to reflect changes in our practices or legal requirements. The latest version will always be available on our website.",
      },
      contact: {
        title: "Contact Information",
        content: "If you have any questions or concerns about this Privacy Policy, please contact us at:",
      },
      consent: {
        title: "Consent",
        content: "By using our website and services, you acknowledge that you have read and understood this Privacy Policy and agree to its terms.",
      },
      accessibility: {
        title: "Privacy Policy Accessibility",
        content: "Our Privacy Policy is accessible via the link on any form requiring personal information or phone number submission.",
      },
      licensing: {
        title: "Licensing & NMLS",
        content: `One Nine Homes is committed to transparent, compliant lending. Ray Corado, NMLS #1848722. Licensed in: ${licensedStatesText}. Powered by West Capital Lending, NMLS #1566096. Equal Housing Opportunity.`,
      },
    },
  },
};

export type Dictionary = typeof en;
