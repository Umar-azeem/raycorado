import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { loanPrograms } from "@/app/data/loanPrograms";
import {
  LOGO_ALT,
  RATE_DISCLAIMER,
  licensedStatesText,
  siteConfig,
} from "@/lib/site";
import { SocialLinks } from "./SocialLinks";

export function EqualHousingLogo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-label="Equal Housing Opportunity"
      className={className}
      fill="currentColor"
    >
      <path d="M32 4 2 22v6h6v32h48V28h6v-6L32 4Zm18 50H14V25.5L32 14l18 11.5V54Z" />
      <rect x="20" y="30" width="24" height="5" />
      <rect x="20" y="40" width="24" height="5" />
    </svg>
  );
}

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/loan-programs", label: "Loan Programs" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-of-use", label: "Terms of Use" },
  { href: "/disclosures", label: "Disclosures & Texas Notice" },
];

const linkCls =
  "inline-flex min-h-8 items-center py-1.5 text-[#C9DAFF] underline-offset-4 hover:text-white hover:underline";

export function Footer() {
  return (
    <footer className="bg-[#0A1F44] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1.3fr_.8fr_1.4fr_1fr] lg:px-8">
        <div>
          <Link
            href="/"
            className="inline-block rounded-xl bg-white px-4 py-3"
          >
            <Image
              src="/img/3d.png"
              alt={LOGO_ALT}
              width={2172}
              height={724}
              className="h-16 w-auto"
            />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-6 text-[#C9DAFF]">
            {siteConfig.tagline}
          </p>
          <div className="mt-6 flex flex-col gap-2 text-sm">
            <a href={siteConfig.phoneHref} className="flex min-h-8 items-center gap-2 text-[#C9DAFF] hover:text-white">
              <Phone className="size-4 shrink-0" /> {siteConfig.phone}
            </a>
            <a href={`mailto:${siteConfig.email}`} className="flex min-h-8 items-center gap-2 text-[#C9DAFF] hover:text-white">
              <Mail className="size-4 shrink-0" /> {siteConfig.email}
            </a>
            <span className="flex items-start gap-2 py-1 text-[#C9DAFF]">
              <MapPin className="mt-0.5 size-4 shrink-0" />
              <span>
                {siteConfig.address.street}
                <br />
                {siteConfig.address.cityStateZip}
              </span>
            </span>
          </div>
        </div>

        <nav aria-labelledby="footer-quick-links">
          <h2 id="footer-quick-links" className="mb-4 text-sm font-semibold">
            Quick Links
          </h2>
          <ul className="flex flex-col gap-1 text-sm">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkCls}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={siteConfig.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={linkCls}
              >
                Apply Now
              </a>
            </li>
          </ul>
        </nav>

        <nav aria-labelledby="footer-loan-programs">
          <h2 id="footer-loan-programs" className="mb-4 text-sm font-semibold">
            Loan Programs
          </h2>
          <ul className="grid grid-cols-1 gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
            {loanPrograms.map((p) => (
              <li key={p.slug}>
                <Link href={`/loan-programs/${p.slug}`} className={linkCls}>
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 text-sm font-semibold">Connect with us</h2>
          <SocialLinks tone="dark" />
        </div>
      </div>

      {/* Award (Step 8) */}
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-5 px-5 py-8 sm:flex-row sm:items-center lg:px-8">
          <Image
            src={siteConfig.award.image}
            alt={siteConfig.award.alt}
            width={59}
            height={96}
            className="h-24 w-auto shrink-0 bg-white"
          />
          <div className="text-sm">
            <p className="font-semibold">{siteConfig.award.footer}</p>
            <p className="mt-1 text-xs text-[#C9DAFF]">
              {siteConfig.award.footnote}
            </p>
          </div>
        </div>
      </div>

      {/* Licensing & disclosures (Step 4 / Step 7) */}
      <div className="border-t border-white/15">
        <div className="mx-auto max-w-7xl space-y-3 px-5 py-8 text-xs leading-relaxed text-[#C9DAFF] lg:px-8">
          <p className="font-semibold text-white">
            {siteConfig.loanOfficer}, NMLS #{siteConfig.nmls}. Licensed in{" "}
            {licensedStatesText}.
          </p>
          <p>
            {siteConfig.legalName}, powered by {siteConfig.companyName}, NMLS #
            {siteConfig.companyNmls}. {siteConfig.address.street},{" "}
            {siteConfig.address.cityStateZip}.
          </p>
          <p>
            Verify licensing at{" "}
            <a
              href={siteConfig.nmlsConsumerAccessUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-1.5 text-white underline"
            >
              NMLS Consumer Access (nmlsconsumeraccess.org)
            </a>
            . Texas consumers: see our{" "}
            <Link href="/disclosures" className="inline-block py-1.5 text-white underline">
              Texas complaint and recovery fund notice
            </Link>
            .
          </p>
          <p>{RATE_DISCLAIMER}</p>
          <p className="flex items-center gap-3 pt-1">
            <EqualHousingLogo className="size-9 shrink-0 text-white" />
            <span className="font-semibold text-white">
              Equal Housing Opportunity
            </span>
          </p>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-[#C9DAFF] sm:flex-row sm:justify-between lg:px-8">
          <span>
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights
            reserved.
          </span>
          <span className="flex gap-4">
            <Link href="/privacy-policy" className="inline-flex min-h-8 items-center hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-of-use" className="inline-flex min-h-8 items-center hover:text-white">
              Terms of Use
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
