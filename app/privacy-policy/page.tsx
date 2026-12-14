import Link from "next/link";
import {
  Shield,
  Mail,
  Phone,
  FileText,
  Users,
  Lock,
  Bell,
  Share2,
  Eye,
  ArrowUpRight,
  CheckCircle,
} from "lucide-react";
import { MapPin } from "lucide-react";
<<<<<<< HEAD
import { pageMeta, siteConfig, licensedStatesText } from "@/lib/site";
=======
import { pageMeta, siteConfig, licensedStatesText, SMS_CONSENT_TEXT } from "@/lib/site";
>>>>>>> d30ae55 (fix 2nd)

export const metadata = pageMeta({
  title: "Privacy Policy",
  description:
    "Learn how One Nine Homes collects, uses, and protects your personal information, including SMS messaging disclosures.",
  path: "/privacy-policy",
});

const sections = [
  {
    icon: Shield,
    title: "Introduction",
    content: `At One Nine Homes, your privacy is important to us. This Privacy Policy outlines how we collect, use, and protect your personal information, including any SMS disclosures as required by law. By using our website or services, you consent to the practices described in this policy.`,
  },
  {
    icon: FileText,
    title: "Information We Collect",
    content: `We may collect personal information when you visit our website, fill out forms, or communicate with us. This may include:`,
    list: [
      "Name",
      "Email address",
      "Phone number",
      "Any additional information provided through web forms",
    ],
  },
  {
    icon: Bell,
    title: "How We Use Your Information",
    content: `Your information is used for the following purposes:`,
    list: [
      "To provide and improve our services",
      "To contact you regarding your inquiries or transactions",
      "To send SMS messages about your inquiry, only if you check the SMS consent box",
    ],
    note: "SMS messages are sent only if you check the SMS consent box on our contact form. Consent is not a condition of purchase. Message frequency may vary.",
  },
  {
    icon: Mail,
    title: "SMS Disclosure",
<<<<<<< HEAD
    content: `By checking the SMS consent box and clicking "Send my message," you agree to One Nine Homes' Terms of Use and Privacy Policy. You consent to receive phone calls and SMS messages from One Nine Homes to provide updates on your loan progress and/or for marketing purposes. Message frequency depends on your activity. You may opt-out by texting "STOP". Message and data rates may apply. Reply "HELP" to receive help.`,
    list: [
      "Receive text messages and notifications from One Nine Homes.",
      "Allow us to use your information in compliance with this Privacy Policy.",
      "Message Frequency: Message frequency depends on your activity.",
      'Opt-Out Instructions: Reply "STOP" to any text message to unsubscribe from future messaging.',
      'Help Information: Reply "HELP" to receive more information.',
      "Rates: Message and data rates may apply based on your mobile carrier.",
    ],
=======
    content: `SMS messages are sent only to people who check the SMS consent box on our contact form and click "Send my message." That box reads, word for word:`,
    quote: SMS_CONSENT_TEXT,
>>>>>>> d30ae55 (fix 2nd)
    termsLink: true,
  },
  {
    icon: Share2,
    title: "Third-Party Sharing",
    content: `We do not share your data with third parties for marketing or promotional purposes. If any data is shared with third parties, it will exclude text messaging opt-in data and consent. Text messaging opt-in data is not shared with third parties under any circumstances.`,
  },
  {
    icon: Eye,
    title: "Your Rights",
    content: `You have the right to:`,
    list: [
      "Access and request a copy of your personal data.",
      "Opt-out of SMS messaging at any time.",
      "Request corrections to your personal information.",
      "Request deletion of your personal data where legally permissible.",
    ],
  },
  {
    icon: Lock,
    title: "Data Security",
    content: `We implement robust security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. We take pride in our internal system security checkpoints and protocols.`,
  },
  {
    icon: FileText,
    title: "Privacy Policy Updates",
    content: `This policy may be updated periodically to reflect changes in our practices or legal requirements. The latest version will always be available on our website.`,
  },
  {
    icon: Users,
    title: "Contact Information",
    content: `If you have any questions or concerns about this Privacy Policy, please contact us at:`,
    contact: true,
  },
  {
    icon: CheckCircle,
    title: "Consent",
    content: `By using our website and services, you acknowledge that you have read and understood this Privacy Policy and agree to its terms.`,
  },
  {
    icon: Shield,
    title: "Privacy Policy Accessibility",
    content: `Our Privacy Policy is accessible via the link on any form requiring personal information or phone number submission.`,
  },
  {
    icon: Shield,
    title: "Licensing & NMLS",
    content: `One Nine Homes is committed to transparent, compliant lending. Ray Corado, NMLS #1848722. Licensed in: ${licensedStatesText}. Powered by West Capital Lending, NMLS #1566096. Equal Housing Opportunity.`,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-[#033DB7] to-[#447df8] py-16 lg:py-24">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-grid-pattern" />
        </div>
        <div className="relative z-10 mx-auto max-w-4xl px-5 text-center lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white backdrop-blur-sm">
            <Shield className="size-3.5" />
            Privacy Policy
          </div>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Your Privacy <span className="text-[#63F807]">Matters</span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-white/80 text-lg">
            Learn how One Nine Homes collects, uses, and protects your
            personal information.
          </p>
          <p className="mt-2 text-sm text-white/60">
            Last updated:{" "}
            December 15, 2026
          </p>
        </div>
      </section>

      {/* Privacy Policy Content */}
      <section className="mx-auto max-w-4xl px-5 py-16 lg:px-8 lg:py-24">
        <div className="space-y-10">
          {sections.map((section, index) => (
            <div
              key={index}
              className="rounded-2xl border border-border bg-card p-6 shadow-lg transition-all hover:shadow-primary/5 sm:p-8"
            >
              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-primary/10 p-2.5 shrink-0">
                  <section.icon className="size-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {section.title}
                  </h2>
                  <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted-foreground">
                    <p>{section.content}</p>

                    {section.list && (
                      <ul className="mt-3 space-y-2">
                        {section.list.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-primary mt-1">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

<<<<<<< HEAD
=======
                    {"quote" in section && section.quote && (
                      <blockquote className="rounded-lg border-l-4 border-primary bg-primary/5 p-4 text-foreground">
                        &ldquo;{section.quote}&rdquo;
                      </blockquote>
                    )}
>>>>>>> d30ae55 (fix 2nd)
                    {"termsLink" in section && section.termsLink && (
                      <p>
                        Read our{" "}
                        <Link href="/terms-of-use" className="text-primary underline">
                          Terms of Use
                        </Link>
                        .
                      </p>
                    )}
                    {section.note && (
                      <div className="mt-3 rounded-lg bg-primary/5 p-3 text-sm text-primary">
                        <p className="font-medium">{section.note}</p>
                      </div>
                    )}

                    {section.contact && (
                      <div className="mt-4 space-y-2 rounded-lg bg-muted p-4">
                        <a
                          href="tel:+19726083563"
                          className="flex min-h-8 items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                        >
                          <Phone className="size-4 text-primary" />
                          Office: +1 (972) 608-3563
                        </a>
                        <a
                          href="mailto:rcorado@westcapitallending.com"
                          className="flex min-h-8 items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                        >
                          <Mail className="size-4 text-primary" />
                          rcorado@westcapitallending.com
                        </a>
                        <a
                          href="mailto:info@raycorado.com"
                          className="flex min-h-8 items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                        >
                          <Mail className="size-4 text-primary" />
                          info@raycorado.com
                        </a>
                        <p className="flex items-start gap-2 text-muted-foreground">
                          <MapPin className="size-4 text-primary mt-0.5 shrink-0" />
                          {siteConfig.address.street}, {siteConfig.address.cityStateZip}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 rounded-2xl border border-border bg-gradient-to-r from-[#1A6686]/5 to-[#00587E]/5 p-6 text-center sm:p-8">
          <h3 className="text-lg font-semibold">Have Questions?</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            We&apos;re here to help. Contact us anytime for privacy-related
            concerns.
          </p>
          <Link
            href="/contact"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 hover:scale-105"
          >
            Contact Us
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
