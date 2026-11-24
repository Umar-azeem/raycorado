"use client";

import { useState, FormEvent } from "react";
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

const PRIMARY_EMAIL = "rcorado@westcapitallending.com";
const SECONDARY_EMAIL = "info@raycorado.com";
const OFFICE_PHONE = "+1 (972) 608-3563";

// P0: mobile number removed (was a duplicate of the office line, unverified).
// Add back only after you confirm the correct direct/mobile number.

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // P0: SMS consent is a separate, explicit checkbox — not implied by submitting
  const [smsConsent, setSmsConsent] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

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

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Submission failed");
      setSent(true);
      form.reset();
      setSmsConsent(false);
    } catch {
      setError(
        "We couldn't send your message. Please call " +
          OFFICE_PHONE +
          " or email " +
          PRIMARY_EMAIL +
          ".",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="pt-16 overflow-x-hidden">
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1560520653-9e0e4c89a7a8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
          <div className="absolute inset-0 bg-primary/5" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8 text-center">
          <p className="font-mono text-xs uppercase tracking-[.25em] text-primary">
            Get in touch
          </p>
          <h1 className="mt-6 text-5xl font-semibold tracking-[-.05em] sm:text-7xl lg:text-8xl">
            Restoring hope in
            <span className="text-primary block sm:inline">
              {" "}
              homeownership.
            </span>
          </h1>
          <p className="mt-8 max-w-2xl mx-auto text-lg leading-8 text-muted-foreground">
            Let us partner with you in purchasing your first home — or leverage
            the equity in your home to achieve your goals. We make it look easy.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Contact + Form */}
      <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-8 lg:pb-32 -mt-8 relative z-20">
        <div className="grid gap-16 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[.25em] text-primary">
              Start a conversation
            </p>
            <h2 className="mt-6 text-4xl font-semibold tracking-[-.05em] sm:text-5xl">
              Tell us what&apos;s <span className="text-primary">next.</span>
            </h2>
            <p className="mt-8 max-w-md text-lg leading-8 text-muted-foreground">
              With over 20 years of experience, we&apos;ll work with you every
              step of the way to find the best loan options and secure the most
              favorable terms.
            </p>

            {/* P1: direct call / text / email / scheduling */}
            <div className="mt-10 grid grid-cols-2 gap-3">
              <a
                href="tel:+19726083563"
                className="flex items-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-medium hover:border-primary hover:text-primary transition-colors"
              >
                <Phone className="size-4 text-primary" /> Call
              </a>
              <a
                href="sms:+19726083563"
                className="flex items-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-medium hover:border-primary hover:text-primary transition-colors"
              >
                <MessageSquare className="size-4 text-primary" /> Text
              </a>
              <a
                href={`mailto:${PRIMARY_EMAIL}`}
                className="flex items-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-medium hover:border-primary hover:text-primary transition-colors"
              >
                <Mail className="size-4 text-primary" /> Email
              </a>
              <a
                href="https://westcaplending.loanzify.io/register/raybere-corado"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-medium hover:border-primary hover:text-primary transition-colors"
              >
                <CalendarClock className="size-4 text-primary" /> Schedule
              </a>
            </div>

            {/* Contact info */}
            <div className="mt-12 flex flex-col gap-6 text-sm">
              <div className="flex flex-col gap-2">
                <a
                  href={`mailto:${PRIMARY_EMAIL}`}
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group"
                >
                  <Mail className="size-5 text-primary" />
                  {PRIMARY_EMAIL}
                </a>
                <a
                  href={`mailto:${SECONDARY_EMAIL}`}
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group ml-8"
                >
                  {SECONDARY_EMAIL}
                </a>
              </div>

              <a
                href="tel:+19726083563"
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group"
              >
                <Phone className="size-5 text-primary" />
                {OFFICE_PHONE}
              </a>

              {/* P1: office hours — CONFIRM these before publishing */}
              <div className="flex items-start gap-3 text-muted-foreground">
                <Clock className="size-5 text-primary mt-0.5 shrink-0" />
                <div className="flex flex-col gap-1">
                  <span>Mon – Fri: 8 AM – 5 PM</span>
                  <span>Sat: 8 AM – 2 PM</span>
                  <span>Sun: Closed</span>
                  <span className="text-xs italic">
                    (confirm hours with compliance before publish)
                  </span>
                </div>
              </div>

              {/* P0: single verified office only. Add others after NMLS validation. */}
              <div className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="size-5 text-primary mt-0.5 shrink-0" />
                <div className="flex flex-col gap-1">
                  <span className="font-medium text-foreground">
                    Office
                  </span>
                  17911 Von Karman Ave, Suite 400
                  <br />
                  Irvine, CA 92614
                </div>
              </div>
            </div>

            {/* P1: social */}
            <div className="mt-10">
              <p className="text-sm font-medium text-muted-foreground mb-4">
                Connect with us
              </p>
              <div className="flex gap-4">
                <a
                  href="https://www.facebook.com/RayCoradoHomes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-primary/10 text-primary hover:bg-[#1877f2] hover:text-white transition-all duration-300 hover:scale-110"
                  aria-label="Facebook"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 320 512" className="size-5">
                    <path d="M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5c16.3 0 29.4 .4 37 1.2V7.9C291.4 4 256.4 0 236.2 0C129.3 0 80 50.5 80 159.4v42.1H14v97.8H80z" />
                  </svg>
                </a>
                <a
                  href="http://linkedin.com/in/raycorado/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-primary/10 text-primary hover:bg-[#0077b5] hover:text-white transition-all duration-300 hover:scale-110"
                  aria-label="LinkedIn"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 448 512" className="size-5">
                    <path d="M100.3 448H7.4V148.9h92.9zM53.8 108.1C24.1 108.1 0 83.5 0 53.8a53.8 53.8 0 0 1 107.6 0c0 29.7-24.1 54.3-53.8 54.3zM447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3V448z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/raycorado/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-primary/10 text-primary hover:bg-[#c13584] hover:text-white transition-all duration-300 hover:scale-110"
                  aria-label="Instagram"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 448 512" className="size-5">
                    <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
                  </svg>
                </a>
                <a
                  href="https://www.youtube.com/@raycorado/featured"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-primary/10 text-primary hover:bg-[#ff0000] hover:text-white transition-all duration-300 hover:scale-110"
                  aria-label="YouTube"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 576 512" className="size-5">
                    <path d="M549.7 124.1c-6.3-23.7-24.8-42.3-48.3-48.6C458.8 64 288 64 288 64S117.2 64 74.6 75.5c-23.5 6.3-42 24.9-48.3 48.6-11.4 42.9-11.4 132.3-11.4 132.3s0 89.4 11.4 132.3c6.3 23.7 24.8 41.5 48.3 47.8C117.2 448 288 448 288 448s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48.3-47.8 11.4-42.9 11.4-132.3 11.4-132.3s0-89.4-11.4-132.3zm-317.5 213.5V175.2l142.7 81.2-142.7 81.2z" />
                  </svg>
                </a>
                <a
                  href="https://www.zillow.com/profile/raycorado"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300 hover:scale-110 hover:bg-[#006AFF] hover:text-white"
                  aria-label="Zillow"
                >
                  <span className="text-[10px] font-bold">Z</span>
                </a>
              </div>
            </div>

            {/* Licensing */}
            <div className="mt-10 rounded-xl border border-border bg-card/60 p-4 text-xs text-muted-foreground leading-relaxed">
              <p className="font-medium text-foreground">NMLS# 1848722</p>
              <p className="mt-1">
                Licensed in: AZ, CA, CO, FL, MD, MI, PA, TN, TX, VA, WA
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-3xl border border-border bg-card/80 backdrop-blur-sm p-6 sm:p-10 shadow-2xl">
            {sent ? (
              <div className="flex flex-col items-center text-center py-8">
                <div className="w-14 h-14 rounded-full bg-green-500/10 flex items-center justify-center mb-6">
                  <Check size={28} className="text-green-500" />
                </div>
                <span className="font-mono text-xs uppercase tracking-[.25em] text-primary">
                  Message sent
                </span>
                <h3 className="mt-4 text-2xl font-semibold tracking-[-.05em]">
                  Thanks for reaching out.
                </h3>
                <p className="mt-3 max-w-sm text-muted-foreground">
                  We received your message and will be in touch soon to continue
                  the conversation.
                </p>
                <button
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:brightness-110 transition-all"
                  onClick={() => setSent(false)}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                {/* P1: honeypot, hidden from users */}
                <div className="absolute left-[-9999px]" aria-hidden="true">
                  <label>
                    Company website
                    <input
                      name="company_website"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </label>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="flex flex-col gap-2 text-sm font-medium">
                    First name *
                    <input
                      className="rounded-xl border border-input bg-background/50 px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      required
                      name="firstName"
                      placeholder="John"
                    />
                  </label>
                  <label className="flex flex-col gap-2 text-sm font-medium">
                    Last name *
                    <input
                      className="rounded-xl border border-input bg-background/50 px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      required
                      name="lastName"
                      placeholder="Doe"
                    />
                  </label>
                </div>

                <label className="mt-6 flex flex-col gap-2 text-sm font-medium">
                  Email address *
                  <input
                    className="rounded-xl border border-input bg-background/50 px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    required
                    type="email"
                    name="email"
                    placeholder="john@example.com"
                  />
                </label>

                <label className="mt-6 flex flex-col gap-2 text-sm font-medium">
                  Phone number *
                  <input
                    className="rounded-xl border border-input bg-background/50 px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    required
                    type="tel"
                    name="phone"
                    placeholder="(555) 123-4567"
                  />
                </label>

                <label className="mt-6 flex flex-col gap-2 text-sm font-medium">
                  What are you exploring? *
                  <select
                    className="rounded-xl border border-input bg-background/50 px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all appearance-none"
                    required
                    name="intent"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select one
                    </option>
                    <option value="Purchase">Buying a home</option>
                    <option value="Refinance">Refinancing</option>
                    <option value="Home Equity">Home equity / cash-out</option>
                    <option value="FHA Loan">FHA loan</option>
                    <option value="VA Loan">VA loan</option>
                    <option value="Jumbo Loan">Jumbo loan</option>
                    <option value="Investment Property">Investment property</option>
                    <option value="Rehab Loan">Rehab / renovation loan</option>
                    <option value="General Questions">Not sure yet</option>
                  </select>
                </label>

                <label className="mt-6 flex flex-col gap-2 text-sm font-medium">
                  Tell us a little more *
                  <textarea
                    className="resize-none rounded-xl border border-input bg-background/50 px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    required
                    name="message"
                    rows={4}
                    placeholder="Tell us about your mortgage needs..."
                  />
                  {/* P1: explicitly avoid requesting SSN / documents / account numbers here */}
                  <span className="text-xs font-normal text-muted-foreground">
                    Please don&apos;t include Social Security, bank account, or
                    document details in this form — we&apos;ll request those
                    securely after we connect.
                  </span>
                </label>

                {/* P0: separate, explicit SMS consent — never bundled */}
                <label className="mt-6 flex items-start gap-3 text-xs text-muted-foreground">
                  <input
                    type="checkbox"
                    name="smsConsent"
                    checked={smsConsent}
                    onChange={(e) => setSmsConsent(e.target.checked)}
                    className="mt-0.5 size-4 rounded border-input accent-primary"
                  />
                  <span>
                    I agree to receive SMS text messages from RC Homes about my
                    inquiry. Message frequency varies. Message &amp; data rates
                    may apply. Reply STOP to opt out or HELP for help. Consent
                    is not a condition of purchase.
                  </span>
                </label>

                {error && (
                  <p className="mt-4 rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-600">
                    {error}
                  </p>
                )}

                <button
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:brightness-110 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                  type="submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Send my message"}{" "}
                  <ArrowRight size={17} />
                </button>

                <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground mt-6">
                  <Lock size={14} />
                  <span>Your information is transmitted securely.</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}