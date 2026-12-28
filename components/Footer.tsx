import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import {
  licensedStatesText,
  siteConfig,
} from "@/lib/site";
import { localizePath, type Dictionary, type Lang } from "@/lib/i18n";
import { rich } from "@/lib/i18n/rich";
import { SocialLinks } from "./SocialLinks";

const linkCls =
  "inline-flex min-h-8 items-center py-1.5 text-[#C9DAFF] underline-offset-4 hover:text-white hover:underline";

export function Footer({
  lang,
  t,
  programs,
}: {
  lang: Lang;
  t: Dictionary;
  programs: { slug: string; title: string }[];
}) {
  const to = (path: string) => localizePath(path, lang);
  const quickLinks = [
    { href: to("/"), label: t.nav.home },
    { href: to("/about"), label: t.nav.about },
    { href: to("/loan-programs"), label: t.nav.loanPrograms },
    { href: to("/contact"), label: t.nav.contact },
    { href: to("/privacy-policy"), label: t.common.privacyPolicy },
    { href: to("/terms-of-use"), label: t.common.termsOfUse },
    { href: to("/disclosures"), label: t.footer.disclosures },
  ];

  return (
    <footer className="bg-[#0A1F44] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1.3fr_.8fr_1.4fr_1fr] lg:px-8">
        <div>
          <Link
            href={to("/")}
            className="inline-block rounded-xl bg-white px-4 py-3"
          >
            <Image
              src="/img/3d.png"
              alt={t.common.logoAlt}
              width={2172}
              height={724}
              className="h-16 w-auto"
            />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-6 text-[#C9DAFF]">
            {t.common.tagline}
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
            {t.footer.quickLinks}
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
                {t.common.applyNow}
              </a>
            </li>
          </ul>
        </nav>

        <nav aria-labelledby="footer-loan-programs">
          <h2 id="footer-loan-programs" className="mb-4 text-sm font-semibold">
            {t.meta.loanPrograms.title}
          </h2>
          <ul className="grid grid-cols-1 gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
            {programs.map((p) => (
              <li key={p.slug}>
                <Link href={to(`/loan-programs/${p.slug}`)} className={linkCls}>
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 text-sm font-semibold">{t.footer.connect}</h2>
          <SocialLinks tone="dark" />
        </div>
      </div>

      {/* Award (Step 8) */}
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-5 px-5 py-8 sm:flex-row sm:items-center lg:px-8">
          <Image
            src={siteConfig.award.image}
            alt={t.common.award.alt}
            width={59}
            height={96}
            className="h-24 w-auto shrink-0 bg-white"
          />
          <div className="text-sm">
            <p className="font-semibold">{t.common.award.footer}</p>
            <p className="mt-1 text-xs text-[#C9DAFF]">
              {t.common.award.footnote}
            </p>
          </div>
        </div>
      </div>

      {/* Licensing & disclosures (Step 4 / Step 7) */}
      <div className="border-t border-white/15">
        <div className="mx-auto max-w-7xl space-y-3 px-5 py-8 text-xs leading-relaxed text-[#C9DAFF] lg:px-8">
          <p className="font-semibold text-white">
            {siteConfig.loanOfficer}, NMLS #{siteConfig.nmls}. {t.common.licensedIn}{" "}
            {licensedStatesText}.
          </p>
          <p>
            {siteConfig.legalName}, {t.footer.poweredBy} {siteConfig.companyName}, NMLS #
            {siteConfig.companyNmls}. {siteConfig.address.street},{" "}
            {siteConfig.address.cityStateZip}.
          </p>
          <p>
            {rich(t.footer.verify, {
              nmls: (c) => (
                <a
                  href={siteConfig.nmlsConsumerAccessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-1.5 text-white underline"
                >
                  {c}
                </a>
              ),
              texas: (c) => (
                <Link href={to("/disclosures")} className="inline-block py-1.5 text-white underline">
                  {c}
                </Link>
              ),
            })}
          </p>
          <p>{t.common.rateDisclaimer}</p>
          <p className="flex items-center gap-3 pt-1">
            {/* HUD's own artwork (hud.gov/contactus/hudgraphics); don't recolor or crop */}
            <Image
              src="/img/equal-housing-opportunity.png"
              alt={t.footer.equalHousingAlt}
              width={492}
              height={525}
              className="h-20 w-auto shrink-0 bg-white p-1"
            />
            <span className="font-semibold text-white">
              {t.common.equalHousing}
            </span>
          </p>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-[#C9DAFF] sm:flex-row sm:justify-between lg:px-8">
          <span>
            © {new Date().getFullYear()} {siteConfig.legalName}. {t.footer.rights}
          </span>
          <span className="flex gap-4">
            <Link href={to("/privacy-policy")} className="inline-flex min-h-8 items-center hover:text-white">
              {t.common.privacyPolicy}
            </Link>
            <Link href={to("/terms-of-use")} className="inline-flex min-h-8 items-center hover:text-white">
              {t.common.termsOfUse}
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
