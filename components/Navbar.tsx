"use client";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  Home,
  Info,
  Landmark,
  Phone,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { loanPrograms } from "@/app/data/loanPrograms";
import { siteConfig } from "@/lib/site";
import { MobileMenu } from "./MobileMenu";

import { LOGO_ALT } from "@/lib/site";

function AwardBar() {
  return (
    <div className="bg-[#0A1F44] text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-4 py-1.5 sm:justify-start lg:px-8">
        <Image
          src={siteConfig.award.image}
          alt={siteConfig.award.alt}
          width={34}
          height={56}
          className="h-10 w-auto shrink-0 sm:h-14"
          priority
        />
        <p className="truncate text-xs font-semibold tracking-wide sm:text-sm">
          <span className="sm:hidden">D Magazine Best Mortgage Professional 2026</span>
          <span className="hidden sm:inline">{siteConfig.award.bar}</span>
        </p>
      </div>
    </div>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [loanDrop, setLoanDrop] = useState(false);
  const active = (path: string) =>
    pathname === path
      ? "text-primary"
      : "text-muted-foreground hover:text-foreground";

  return (
    <>
      <header className="sticky inset-x-0 top-0 z-30 border-b border-border/60 bg-background/90 backdrop-blur-xl">
        <AwardBar />
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 md:h-24 lg:px-8">
          <Link href="/" className="flex shrink-0 items-center">
            <Image
              src="/img/3d.png"
              alt={LOGO_ALT}
              width={2172}
              height={724}
              priority
              className="h-14 w-auto md:h-20"
            />
          </Link>

          <nav className="hidden items-center gap-6 text-sm lg:flex">
            <Link
              href="/"
              className={`flex items-center gap-1.5 py-2 ${active("/")}`}
            >
              <Home className="size-4" />
              Home
            </Link>

            <Link
              href="/about"
              className={`flex items-center gap-1.5 py-2 ${active("/about")}`}
            >
              <Info className="size-4" />
              About
            </Link>

            <div
              className="relative"
              // Mouse only: on touch, "enter" fires just before the tap's click
              // and the two would cancel out, so the menu never opened.
              onPointerEnter={(e) => e.pointerType === "mouse" && setLoanDrop(true)}
              onPointerLeave={(e) => e.pointerType === "mouse" && setLoanDrop(false)}
              onKeyDown={(e) => e.key === "Escape" && setLoanDrop(false)}
            >
              <button
                type="button"
                aria-expanded={loanDrop}
                onClick={() => setLoanDrop((v) => !v)}
                className={`flex items-center gap-1.5 py-2 ${
                  pathname.startsWith("/loan-programs")
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Landmark className="size-4" />
                Loan Programs
                <ChevronDown
                  className={`size-4 transition-transform ${loanDrop ? "rotate-180" : ""}`}
                />
              </button>

              <div
                inert={!loanDrop}
                className={`absolute right-0 top-full w-[34rem] pt-4 transition-opacity ${
                  loanDrop
                    ? "pointer-events-auto opacity-100"
                    : "pointer-events-none opacity-0"
                }`}
              >
                <div className="rounded-2xl border border-border bg-card p-2 shadow-xl">
                  <p className="px-3 py-2 text-xs uppercase tracking-widest text-muted-foreground">
                    Mortgage options
                  </p>
                  <div className="grid grid-cols-2">
                    {loanPrograms.map((program) => (
                      <Link
                        key={program.slug}
                        href={`/loan-programs/${program.slug}`}
                        onClick={() => setLoanDrop(false)}
                        className="group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm hover:bg-muted"
                      >
                        <span>{program.title}</span>
                        <ArrowUpRight className="size-4 text-primary opacity-0 transition-opacity group-hover:opacity-100" />
                      </Link>
                    ))}
                  </div>
                  <Link
                    href="/loan-programs"
                    onClick={() => setLoanDrop(false)}
                    className="mt-1 block rounded-xl px-3 py-2.5 text-sm font-semibold text-primary hover:bg-muted"
                  >
                    View all loan programs →
                  </Link>
                </div>
              </div>
            </div>

            <Link
              href="/contact"
              className={`flex items-center gap-1.5 py-2 ${active("/contact")}`}
            >
              Contact
            </Link>

            <a
              href={siteConfig.phoneHref}
              className="flex items-center gap-1.5 py-2 font-semibold text-foreground hover:text-primary"
            >
              <Phone className="size-4" />
              {siteConfig.phone}
            </a>

            <a
              target="_blank"
              rel="noopener noreferrer"
              href={siteConfig.applyUrl}
              className="rounded-full bg-primary px-5 py-2.5 font-semibold text-primary-foreground transition hover:brightness-110"
            >
              Apply Now
            </a>
          </nav>

          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={siteConfig.phoneHref}
              aria-label={`Call ${siteConfig.phone}`}
              className="flex size-11 items-center justify-center rounded-full border border-border"
            >
              <Phone className="size-5" />
            </a>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="flex size-11 items-center justify-center rounded-full border border-border"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
