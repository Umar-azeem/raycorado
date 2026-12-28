"use client";

import { useEffect, useRef, useState, FormEvent } from "react";
import Link from "next/link";
import { siteConfig, licensedStatesText } from "@/lib/site";
import { localizePath, type Lang } from "@/lib/i18n/config";
import { keptState, useKeepState } from "@/lib/i18n/carryOver";
import type { Dictionary } from "@/lib/i18n";
import { fill, rich } from "@/lib/i18n/rich";
import { validateContact } from "@/lib/contact";
import { SocialLinks } from "@/components/SocialLinks";
import {
  Mail,
  MapPin,
  Phone,
  Check,
  ArrowRight,
  Lock,
  Clock,
  CalendarClock,
  MessageSquare,
} from "lucide-react";

const PRIMARY_EMAIL = siteConfig.email;
const SECONDARY_EMAIL = siteConfig.secondaryEmail;
const OFFICE_PHONE = siteConfig.phone;

type Intent = keyof Dictionary["contact"]["form"]["intents"];

// Typed values that survive switching language. SMS consent is left out on
// purpose: it must be given again for the wording the visitor now sees.
const KEPT_FIELDS = ["firstName", "lastName", "email", "phone", "intent", "message"];

export default function ContactView({
  lang,
  t,
  common,
}: {
  lang: Lang;
  t: Dictionary["contact"];
  common: Dictionary["common"];
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const [typed] = useState(() => keptState<Record<string, string>>("contact") ?? {});
  useKeepState("contact", () => {
    const data = new FormData(formRef.current ?? undefined);
    return Object.fromEntries(KEPT_FIELDS.map((k) => [k, String(data.get(k) ?? "")]));
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  // true when the visitor's own email app was opened instead of the form sending
  const [viaEmailApp, setViaEmailApp] = useState(false);
  const confirmationRef = useRef<HTMLDivElement>(null);

  // The confirmation is much shorter than the form, so without this it appears
  // above the visible area and the visitor sees an empty card.
  useEffect(() => {
    if (sent) confirmationRef.current?.scrollIntoView({ block: "center" });
  }, [sent]);
  const [error, setError] = useState<string | null>(null);
  // P0: SMS consent is a separate, explicit checkbox — not implied by submitting
  const [smsConsent, setSmsConsent] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setViaEmailApp(false);

    const form = e.currentTarget;
    const formData = new FormData(form);

    // P1: honeypot — real users never fill this hidden field
    if (formData.get("company_website")) {
      setIsSubmitting(false);
      setSent(true); // silently accept bots, do not send
      return;
    }

    const payload = {
      firstName: String(formData.get("firstName") || ""),
      lastName: String(formData.get("lastName") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      intent: String(formData.get("intent") || ""),
      message: String(formData.get("message") || ""),
      smsConsent, // explicit boolean, validated server-side
    };

    const problem = validateContact(payload, t.errors);
    if (problem) {
      setError(problem);
      setIsSubmitting(false);
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.status === 503) {
        // Email service not configured yet: open the visitor's email app
        // with the inquiry filled in so the lead is not lost.
        const subject = encodeURIComponent(
          `${t.mail.subject} ${payload.firstName} ${payload.lastName}`,
        );
        const body = encodeURIComponent(
          `${t.mail.name}: ${payload.firstName} ${payload.lastName}\n${t.mail.email}: ${payload.email}\n${t.mail.phone}: ${payload.phone}\n${t.mail.exploring}: ${lang === "en" ? payload.intent : t.form.intents[payload.intent as Intent]}\n${t.mail.smsConsent}: ${smsConsent ? t.mail.yes : t.mail.no}\n\n${payload.message}`,
        );
        window.location.href = `mailto:${PRIMARY_EMAIL}?subject=${subject}&body=${body}`;
        // Nothing has been delivered yet, so never show "Message sent" here.
        setViaEmailApp(true);
        setSent(true);
        form.reset();
        setSmsConsent(false);
        return;
      }
      if (!res.ok) throw new Error("Submission failed");
      setSent(true);
      form.reset();
      setSmsConsent(false);
    } catch {
      setError(fill(t.sendFailed, { phone: OFFICE_PHONE, email: PRIMARY_EMAIL }));
    } finally {
      setIsSubmitting(false);
    }
  };

  // The browser's own "fill in this field" bubbles, in the page's language
  const explainField = (e: FormEvent<HTMLFormElement>) => {
    if (!t.fieldErrors) return;
    const field = e.target as HTMLInputElement | HTMLSelectElement;
    field.setCustomValidity("");
    if (field.validity.valueMissing) {
      field.setCustomValidity(
        field.tagName === "SELECT" ? t.fieldErrors.select : t.fieldErrors.required,
      );
    } else if (field.validity.typeMismatch) {
      field.setCustomValidity(t.fieldErrors.email);
    }
  };
  const clearFieldError = (e: FormEvent<HTMLFormElement>) =>
    (e.target as HTMLInputElement).setCustomValidity("");

  return (
    <main className="overflow-x-hidden">
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/img/home.jpg')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
          <div className="absolute inset-0 bg-primary/5" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8 text-center">
          <p className="font-mono text-xs uppercase tracking-[.25em] text-primary">
            {t.eyebrow}
          </p>
          <h1 className="mt-6 text-5xl max-[359px]:text-[2.6rem] font-semibold tracking-[-.05em] sm:text-7xl lg:text-8xl">
            {t.title}
            <span className="text-primary block sm:inline">
              {" "}
              {t.titleHighlight}
            </span>
          </h1>
          <p className="mt-8 max-w-2xl mx-auto text-lg leading-8 text-muted-foreground">
            {t.body}
          </p>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Contact + Form */}
      <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-8 lg:pb-32 -mt-8 relative z-20">
        <div className="grid gap-16 lg:grid-cols-[.8fr_1.2fr]">
          <div className="min-w-0">
            <p className="font-mono text-xs uppercase tracking-[.25em] text-primary">
              {t.startEyebrow}
            </p>
            <h2 className="mt-6 text-4xl font-semibold tracking-[-.05em] sm:text-5xl">
              {rich(t.startTitle, {
                hl: (c) => <span className="text-primary">{c}</span>,
              })}
            </h2>
            <p className="mt-8 max-w-md text-lg leading-8 text-muted-foreground">
              {t.startBody}
            </p>

            {/* P1: direct call / text / email / scheduling */}
            <div className="mt-10 grid grid-cols-2 gap-3">
              <a
                href={siteConfig.phoneHref}
                className="flex items-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-medium hover:border-primary hover:text-primary transition-colors"
              >
                <Phone className="size-4 text-primary" /> {t.call}
              </a>
              <a
                href={siteConfig.smsHref}
                className="flex items-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-medium hover:border-primary hover:text-primary transition-colors"
              >
                <MessageSquare className="size-4 text-primary" /> {t.text}
              </a>
              <a
                href={`mailto:${PRIMARY_EMAIL}`}
                className="flex items-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-medium hover:border-primary hover:text-primary transition-colors"
              >
                <Mail className="size-4 text-primary" /> {t.email}
              </a>
              <a
                href={siteConfig.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-medium hover:border-primary hover:text-primary transition-colors"
              >
                <CalendarClock className="size-4 text-primary" /> {t.schedule}
              </a>
            </div>

            {/* Contact info */}
            <div className="mt-12 flex flex-col gap-6 text-sm">
              <div className="flex flex-col gap-2">
                <a
                  href={`mailto:${PRIMARY_EMAIL}`}
                  className="flex min-h-8 items-center gap-3 text-muted-foreground hover:text-primary transition-colors group"
                >
                  <Mail className="size-5 text-primary" />
                  {PRIMARY_EMAIL}
                </a>
                <a
                  href={`mailto:${SECONDARY_EMAIL}`}
                  className="flex min-h-8 items-center gap-3 text-muted-foreground hover:text-primary transition-colors group ml-8"
                >
                  {SECONDARY_EMAIL}
                </a>
              </div>

              <a
                href={siteConfig.phoneHref}
                className="flex min-h-8 items-center gap-3 text-muted-foreground hover:text-primary transition-colors group"
              >
                <Phone className="size-5 text-primary" />
                {OFFICE_PHONE}
              </a>

              <div className="flex items-start gap-3 text-muted-foreground">
                <Clock className="size-5 text-primary mt-0.5 shrink-0" />
                <div className="flex flex-col gap-1">
                  {common.hours.map((h) => (
                    <span key={h}>{h}</span>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="size-5 text-primary mt-0.5 shrink-0" />
                <div className="flex flex-col gap-1">
                  <span className="font-medium text-foreground">
                    {common.office}
                  </span>
                  {siteConfig.address.street}
                  <br />
                  {siteConfig.address.cityStateZip}
                </div>
              </div>
            </div>

            <div className="mt-10">
              <p className="text-sm font-medium text-muted-foreground mb-4">
                {t.followUs}
              </p>
              <SocialLinks />
            </div>

            {/* Licensing */}
            <div className="mt-10 rounded-xl border border-border bg-card/60 p-4 text-xs text-muted-foreground leading-relaxed">
              <p className="font-medium text-foreground">
                {siteConfig.loanOfficer}, NMLS #{siteConfig.nmls}
              </p>
              <p className="mt-1">{common.licensedIn}: {licensedStatesText}</p>
              <p className="mt-1">
                {common.poweredBy} {siteConfig.companyName}, NMLS #{siteConfig.companyNmls}
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="min-w-0 rounded-3xl border border-border bg-card/80 backdrop-blur-sm p-6 sm:p-10 shadow-2xl">
            {sent ? (
              <div ref={confirmationRef} role="status" className="flex flex-col items-center text-center py-8">
                <div className="w-14 h-14 rounded-full bg-green-500/10 flex items-center justify-center mb-6">
                  {viaEmailApp ? (
                    <Mail size={28} className="text-primary" />
                  ) : (
                    <Check size={28} className="text-green-500" />
                  )}
                </div>
                <span className="font-mono text-xs uppercase tracking-[.25em] text-primary">
                  {viaEmailApp ? t.sent.appEyebrow : t.sent.eyebrow}
                </span>
                <h3 className="mt-4 text-2xl font-semibold tracking-[-.05em]">
                  {viaEmailApp
                    ? t.sent.appTitle
                    : t.sent.title}
                </h3>
                <p className="mt-3 max-w-sm text-muted-foreground">
                  {viaEmailApp ? (
                    rich(t.sent.appBody, {
                      phone: () => (
                        <a href={siteConfig.phoneHref} className="text-primary underline">
                          {OFFICE_PHONE}
                        </a>
                      ),
                      email: () => (
                        <a href={`mailto:${PRIMARY_EMAIL}`} className="text-primary underline">
                          {PRIMARY_EMAIL}
                        </a>
                      ),
                    })
                  ) : (
                    t.sent.body
                  )}
                </p>
                <button
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:brightness-110 transition-all"
                  onClick={() => setSent(false)}
                >
                  {t.sent.again}
                </button>
              </div>
            ) : (
              <form
                ref={formRef}
                className="contact-form relative"
                onSubmit={handleSubmit}
                onInvalidCapture={explainField}
                onInput={clearFieldError}
              >
                {/* Spam trap: people never see it, so anything typed here is a
                    bot. Inline display:none hides it even before the CSS loads,
                    keeps it out of the tab order and away from screen readers;
                    the data-* flags stop password managers from filling it. No
                    label, so nothing shows in text-only views either. */}
                <div hidden inert aria-hidden="true" style={{ display: "none" }}>
                  <input
                    type="text"
                    name="company_website"
                    tabIndex={-1}
                    autoComplete="off"
                    data-1p-ignore=""
                    data-lpignore="true"
                    data-bwignore="true"
                  />
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="flex flex-col gap-2 text-sm font-medium">
                    {t.form.firstName}
                    <input
                      className="rounded-xl border border-input bg-background/50 px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      required
                      name="firstName"
                      defaultValue={typed.firstName}
                      placeholder={t.form.firstNameHint}
                    />
                  </label>
                  <label className="flex flex-col gap-2 text-sm font-medium">
                    {t.form.lastName}
                    <input
                      className="rounded-xl border border-input bg-background/50 px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      required
                      name="lastName"
                      defaultValue={typed.lastName}
                      placeholder={t.form.lastNameHint}
                    />
                  </label>
                </div>

                <label className="mt-6 flex flex-col gap-2 text-sm font-medium">
                  {t.form.email}
                  <input
                    className="rounded-xl border border-input bg-background/50 px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    required
                    type="email"
                    name="email"
                      defaultValue={typed.email}
                    placeholder={t.form.emailHint}
                  />
                </label>

                <label className="mt-6 flex flex-col gap-2 text-sm font-medium">
                  {t.form.phone}
                  <input
                    className="rounded-xl border border-input bg-background/50 px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    required
                    type="tel"
                    name="phone"
                      defaultValue={typed.phone}
                    placeholder="(555) 123-4567"
                  />
                </label>

                <label className="mt-6 flex flex-col gap-2 text-sm font-medium">
                  {t.form.intent}
                  <select
                    className="w-full min-w-0 rounded-xl border border-input bg-background/50 px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all appearance-none"
                    required
                    name="intent"
                    defaultValue={typed.intent ?? ""}
                  >
                    <option value="" disabled>
                      {t.form.selectOne}
                    </option>
                    {Object.entries(t.form.intents).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="mt-6 flex flex-col gap-2 text-sm font-medium">
                  {t.form.message}
                  <textarea
                    className="resize-none rounded-xl border border-input bg-background/50 px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    required
                    name="message"
                      defaultValue={typed.message}
                    rows={4}
                    placeholder={t.form.messageHint}
                  />
                  {/* P1: explicitly avoid requesting SSN / documents / account numbers here */}
                  <span className="text-xs font-normal text-muted-foreground">
                    {t.form.sensitive}
                  </span>
                </label>

                {/* P0: separate, explicit SMS consent — never bundled */}
                <label className="mt-6 flex items-start gap-3 text-xs text-muted-foreground">
                  <input
                    type="checkbox"
                    name="smsConsent"
                    checked={smsConsent}
                    onChange={(e) => setSmsConsent(e.target.checked)}
                    className="mt-0.5 size-5 shrink-0 rounded border-input accent-primary"
                  />
                  <span>
                    {common.smsConsent}{" "}
                    {rich(t.form.seeOur, {
                      privacy: (c) => (
                        <Link href={localizePath("/privacy-policy", lang)} className="py-2.5 text-primary underline">
                          {c}
                        </Link>
                      ),
                      terms: (c) => (
                        <Link href={localizePath("/terms-of-use", lang)} className="py-2.5 text-primary underline">
                          {c}
                        </Link>
                      ),
                    })}
                  </span>
                </label>

                {error && (
                  <p role="alert" className="mt-4 rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-600">
                    {error}
                  </p>
                )}

                <button
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:brightness-110 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                  type="submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? t.form.sending : t.form.send}{" "}
                  <ArrowRight size={17} />
                </button>

                <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground mt-6">
                  <Lock size={14} />
                  <span>{t.form.secure}</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
