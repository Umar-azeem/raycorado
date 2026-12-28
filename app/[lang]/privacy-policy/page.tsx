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
import { siteConfig } from "@/lib/site";
import { localizePath, pageLang, pageMetadata } from "@/lib/i18n";
import { rich } from "@/lib/i18n/rich";

export const generateMetadata = ({ params }: { params: Promise<{ lang: string }> }) =>
  pageMetadata(params, "privacy", "/privacy-policy");

// Order and extras of each section; the text is privacy.sections in lib/i18n
const layout = [
  { key: "introduction", icon: Shield },
  { key: "collect", icon: FileText },
  { key: "use", icon: Bell },
  { key: "sms", icon: Mail, smsConsent: true },
  { key: "sharing", icon: Share2 },
  { key: "rights", icon: Eye },
  { key: "security", icon: Lock },
  { key: "updates", icon: FileText },
  { key: "contact", icon: Users, contact: true },
  { key: "consent", icon: CheckCircle },
  { key: "accessibility", icon: Shield },
  { key: "licensing", icon: Shield },
] as const;

type SectionText = { title: string; content: string; list?: string[]; note?: string };

export default async function PrivacyPolicyPage({
  params,
}: { params: Promise<{ lang: string }> }) {
  const { lang, t } = await pageLang(params);
  const text = t.privacy;
  const sections = layout.map((item) => ({
    smsConsent: false,
    contact: false,
    ...item,
    ...(text.sections[item.key] as SectionText),
  }));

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
            {t.common.privacyPolicy}
          </div>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {rich(text.title, {
              hl: (c) => <span className="text-[#63F807]">{c}</span>,
            })}
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-white/80 text-lg">
            {text.body}
          </p>
          <p className="mt-2 text-sm text-white/60">
            {t.common.lastUpdated} {text.updated}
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

                    {section.smsConsent && (
                      <blockquote className="rounded-lg border-l-4 border-primary bg-primary/5 p-4 text-foreground">
                        &ldquo;{t.common.smsConsent}&rdquo;
                      </blockquote>
                    )}
                    {section.smsConsent && (
                      <p>
                        {rich(text.readTerms, {
                          a: (c) => (
                            <Link href={localizePath("/terms-of-use", lang)} className="py-2.5 text-primary underline">
                              {c}
                            </Link>
                          ),
                        })}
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
                          {t.common.office}: +1 (972) 608-3563
                        </a>
                        <a
                          href="mailto:rcorado@westcapitallending.com"
                          className="flex min-h-8 items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                        >
                          <Mail className="size-4 shrink-0 text-primary" />
                          <span className="min-w-0 [overflow-wrap:anywhere]">rcorado@westcapitallending.com</span>
                        </a>
                        <a
                          href="mailto:info@raycorado.com"
                          className="flex min-h-8 items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                        >
                          <Mail className="size-4 shrink-0 text-primary" />
                          <span className="min-w-0 [overflow-wrap:anywhere]">info@raycorado.com</span>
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
          <h3 className="text-lg font-semibold">{text.questionsTitle}</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            {text.questionsBody}
          </p>
          <Link
            href={localizePath("/contact", lang)}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 hover:scale-105"
          >
            {text.contactUs}
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
