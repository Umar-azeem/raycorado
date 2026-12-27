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
import { loanPrograms } from "@/app/data/loanPrograms";
import { LOGO_ALT, siteConfig } from "@/lib/site";


export function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [loanOpen, setLoanOpen] = useState(false);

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
        aria-label="Mobile navigation"
        inert={!open}
        className={`fixed inset-y-0 left-0 z-50 flex w-[min(84vw,22rem)] flex-col overflow-y-auto bg-background p-6 shadow-2xl transition-transform duration-300 lg:hidden ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-between">
          <Link
            href="/"
            onClick={onClose}
            className="flex items-center gap-3 text-sm font-bold tracking-widest"
          >
            <Image
              src="/img/3d.png"
              alt={LOGO_ALT}
              width={2172}
              height={724}
              className="h-12 w-auto"
            />
          </Link>

          <button
            onClick={onClose}
            aria-label="Close menu"
            className="flex size-11 items-center justify-center rounded-full border border-border"
          >
            <X className="size-5" />
          </button>
        </div>

        <nav className="mt-12 flex flex-col gap-2 text-xl font-semibold">
          <Link
            href="/"
            onClick={onClose}
            className="flex items-center gap-3 rounded-xl px-2 py-3 hover:bg-muted"
          >
            <Home className="size-5" />
            Home
          </Link>

          <Link
            href="/about"
            onClick={onClose}
            className="flex items-center gap-3 rounded-xl px-2 py-3 hover:bg-muted"
          >
            <Info className="size-5" />
            About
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
                Loan Programs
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
                  {loanPrograms.map((program) => (
                    <Link
                      key={program.slug}
                      href={`/loan-programs/${program.slug}`}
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
            href="/privacy-policy"
            onClick={onClose}
            className="flex items-center gap-3 rounded-xl px-2 py-3 hover:bg-muted"
          >
            <ShieldCheck className="size-5" />
            Privacy Policy
          </Link>

          <Link
            href="/contact"
            onClick={onClose}
            className="flex items-center gap-3 rounded-xl px-2 py-3 hover:bg-muted"
          >
            <Phone className="size-5" />
            Contact
          </Link>

          <a
            href={siteConfig.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="mt-6 rounded-full bg-primary px-4 py-3.5 text-center text-base text-primary-foreground"
          >
            Apply Now
          </a>
          <a
            href={siteConfig.phoneHref}
            className="flex items-center justify-center gap-2 rounded-full border border-border px-4 py-3.5 text-center text-base"
          >
            <Phone className="size-5" /> Call {siteConfig.phone}
          </a>
        </nav>
      </aside>
    </>
  );
}
