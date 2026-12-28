"use client";

import Link from "next/link";
import Image from "next/image";
import {
  X,
  ArrowUpRight,
  ChevronDown,
  Home,
  Info,
  Landmark,
  ShieldCheck,
  Phone,
} from "lucide-react";
import { useEffect, useState } from "react";
import { localizePath } from "@/lib/i18n/config";
import { siteConfig } from "@/lib/site";
import { LanguageSwitcher } from "./LanguageSwitcher";
import type { NavProps } from "./Navbar";


export function MobileMenu({
  open,
  onClose,
  lang,
  t,
  common,
  programs,
}: NavProps & {
  open: boolean;
  onClose: () => void;
}) {
  const [loanOpen, setLoanOpen] = useState(false);
  const to = (path: string) => localizePath(path, lang);

  // While open: Escape closes the menu and the page behind it doesn't scroll.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-foreground/30 backdrop-blur-sm transition-opacity lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      <aside
        aria-label={t.mobileNav}
        inert={!open}
        className={`fixed inset-y-0 left-0 z-50 flex w-[min(84vw,22rem)] flex-col overflow-y-auto bg-background p-6 shadow-2xl transition-transform duration-300 lg:hidden ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-between">
          <Link
            href={to("/")}
            onClick={onClose}
            className="flex items-center gap-3 text-sm font-bold tracking-widest"
          >
            <Image
              src="/img/3d.png"
              alt={common.logoAlt}
              width={2172}
              height={724}
              className="h-12 w-auto"
            />
          </Link>

          <button
            onClick={onClose}
            aria-label={t.closeMenu}
            className="flex size-11 items-center justify-center rounded-full border border-border"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="mt-6">
          <LanguageSwitcher lang={lang} label={common.language} tone="light" onSwitch={onClose} />
        </div>

        <nav className="mt-6 flex flex-col gap-2 text-xl font-semibold">
          <Link
            href={to("/")}
            onClick={onClose}
            className="flex items-center gap-3 rounded-xl px-2 py-3 hover:bg-muted"
          >
            <Home className="size-5" />
            {t.home}
          </Link>

          <Link
            href={to("/about")}
            onClick={onClose}
            className="flex items-center gap-3 rounded-xl px-2 py-3 hover:bg-muted"
          >
            <Info className="size-5" />
            {t.about}
          </Link>

          {/* Loan Programs — collapsible dropdown */}
          <div>
            <button
              type="button"
              aria-expanded={loanOpen}
              onClick={() => setLoanOpen((v) => !v)}
              className="flex w-full items-center justify-between rounded-xl px-2 py-3 hover:bg-muted"
            >
              <span className="flex items-center gap-3">
                <Landmark className="size-5" />
                {t.loanPrograms}
              </span>
              <ChevronDown
                className={`size-5 transition-transform ${loanOpen ? "rotate-180" : ""}`}
              />
            </button>

            <div
              inert={!loanOpen}
              className={`grid overflow-hidden transition-all duration-300 ${
                loanOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="min-h-0">
                <div className="ml-4 mt-2 flex flex-col gap-1 border-l border-border pl-4">
                  {programs.map((program) => (
                    <Link
                      key={program.slug}
                      href={to(`/loan-programs/${program.slug}`)}
                      onClick={onClose}
                      className="group flex items-center justify-between rounded-lg py-2.5 text-base font-medium text-muted-foreground hover:text-foreground"
                    >
                      {program.title}
                      <ArrowUpRight className="size-4 text-primary opacity-0 transition-opacity group-hover:opacity-100" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <Link
            href={to("/privacy-policy")}
            onClick={onClose}
            className="flex items-center gap-3 rounded-xl px-2 py-3 hover:bg-muted"
          >
            <ShieldCheck className="size-5" />
            {common.privacyPolicy}
          </Link>

          <Link
            href={to("/contact")}
            onClick={onClose}
            className="flex items-center gap-3 rounded-xl px-2 py-3 hover:bg-muted"
          >
            <Phone className="size-5" />
            {t.contact}
          </Link>

          <a
            href={siteConfig.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="mt-6 rounded-full bg-primary px-4 py-3.5 text-center text-base text-primary-foreground"
          >
            {common.applyNow}
          </a>
          <a
            href={siteConfig.phoneHref}
            className="flex items-center justify-center gap-2 rounded-full border border-border px-4 py-3.5 text-center text-base"
          >
            <Phone className="size-5" /> {common.call} {siteConfig.phone}
          </a>
        </nav>
      </aside>
    </>
  );
}
