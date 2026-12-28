import { LANGS, localizePath, type Lang } from "./i18n/config";

// Single source of truth for brand, contact and licensing facts.
// Change a value here and it updates on every page. Sentences also have a
// Spanish version in lib/i18n/es.ts (common): update both.

// Final production domain. Set NEXT_PUBLIC_SITE_URL in Vercel when the real
// domain (e.g. https://raycorado.com) goes live; canonicals, sitemap,
// robots.txt and Open Graph URLs all follow it automatically.
const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://raycorado.vercel.app"
).replace(/\/$/, "");

export const siteConfig = {
  name: "One Nine Homes",
  legalName: "One Nine Homes, LLC",
  url: siteUrl,
  themeColor: "#013BB6",
  tagline: "Mortgage solutions built around your goals.",
  description:
    "Mortgage solutions built around your goals. Conventional, FHA, VA, jumbo, refinance, DSCR and bank statement loans with Ray Corado, powered by West Capital Lending.",
  ogImage: "/og-image.jpg",

  phone: "+1 (972) 608-3563",
  phoneHref: "tel:+19726083563",
  smsHref: "sms:+19726083563",
  email: "rcorado@westcapitallending.com",
  // Pending (Chavi): confirm this mailbox exists and is monitored. Keep until then.
  secondaryEmail: "info@raycorado.com",

  address: {
    street: "5201 Tennyson Pkwy, Ste 160",
    cityStateZip: "Plano, TX 75024",
  },
  hours: ["Mon – Fri: 8 AM – 5 PM", "Sat: 8 AM – 2 PM", "Sun: Closed"],

  loanOfficer: "Ray Corado",
  nmls: "1848722",
  companyName: "West Capital Lending",
  companyNmls: "1566096",
  licensedStates: [
    "AZ", "CA", "CO", "FL", "MD", "MI", "PA", "TN", "TX", "VA", "WA",
  ],
  nmlsConsumerAccessUrl:
    "https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/1848722",

  applyUrl: "https://westcaplending.loanzify.io/register/raybere-corado",

  social: {
    // Pending (Chavi): update once the Facebook page is renamed to One Nine Homes.
    facebook: "https://www.facebook.com/RayCoradoHomes",
    linkedin: "https://www.linkedin.com/in/raycorado/",
    instagram: "https://www.instagram.com/raycorado/",
    youtube: "https://www.youtube.com/@raycorado/featured",
    zillow: "https://www.zillow.com/lender-profile/raycorado/",
  },

  award: {
    image: "/img/d-best-mortgage-2026.png",
    alt: "D Magazine Best Mortgage Professional 2026",
    bar: "Named a D Magazine Best Mortgage Professional 2026",
    footer:
      "Ray Corado was named a D Magazine Best Mortgage Professional in 2026.",
    // Chavi to confirm exact wording with West Capital Lending compliance.
    footnote:
      "Award issued by D Magazine, 2026. Based on surveys of D Magazine subscribers and recent homebuyers.",
  },
} as const;

export const licensedStatesText = siteConfig.licensedStates.join(", ");

export const RATE_DISCLAIMER =
  "Rates and payments shown are examples only, are not an offer of credit, and may change or not be available at commitment or closing. All loans subject to credit approval, underwriting and program availability.";

const ogLocale: Record<Lang, string> = { en: "en_US", es: "es_US" };

/** hreflang links: the same page in every language. */
export function languageAlternates(path: string) {
  return {
    en: localizePath(path, "en"),
    es: localizePath(path, "es"),
    "x-default": localizePath(path, "en"),
  };
}

/** Per-page metadata: title, description, canonical, hreflang and Open Graph. */
export function pageMeta({
  lang,
  ogAlt,
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  lang: Lang;
  ogAlt: string;
  title: string;
  description: string;
  /** The English path, e.g. "/about" */
  path: string;
  absoluteTitle?: boolean;
}) {
  const url = localizePath(path, lang);
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      type: "website" as const,
      locale: ogLocale[lang],
      alternateLocale: LANGS.filter((l) => l !== lang).map((l) => ogLocale[l]),
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: fullTitle,
      description,
      images: [siteConfig.ogImage],
    },
  };
}

export const LOGO_ALT = "One Nine Homes, Ray Corado, Mortgage Advisor";

// One SMS consent statement, rendered word-for-word on the Contact form
// checkbox, in the Privacy Policy and on the Terms of Use page.
// Pending compliance approval (see CHANGES.md). Change it here only.
export const SMS_CONSENT_TEXT =
  "I agree to receive SMS text messages from One Nine Homes about my inquiry. Message frequency varies. Message & data rates may apply. Reply STOP to opt out or HELP for help. Consent is not a condition of purchase.";
