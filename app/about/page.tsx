import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import { Phone, Mail, MapPin } from "lucide-react";
import { loanPrograms } from "@/app/data/loanPrograms";
import { Hero } from "@/components/Hero";
import { pageMeta, siteConfig, licensedStatesText } from "@/lib/site";
import {
  Home,
  TrendingUp,
  RefreshCw,
  Shield,
  Award,
  Building2,
  Landmark,
  FileText,
  ArrowUpRight,
  Check,
} from "lucide-react";

export const metadata = pageMeta({
  title: "About Ray Corado",
  description:
    "Meet Ray Corado, Branch Manager and Loan Originator at One Nine Homes, powered by West Capital Lending. 20+ years in mortgage and banking, bilingual service, and access to multiple wholesale lenders.",
  path: "/about",
});

const teamMembers = [
  {
    name: "Ray Corado",
    title: "Branch Manager & Loan Originator",
    email: "rcorado@westcapitallending.com",
    phone: "+1 (972) 608-3563",
    nmls: "NMLS# 1848722",
    image: "/img/dp1.png",
    bio: "Ray Corado brings more than 20 years of banking and mortgage experience to One Nine Homes, powered by West Capital Lending. As Branch Manager and Loan Originator, he helps buyers, refinancers, and real estate investors find financing through access to multiple wholesale lenders. Ray is bilingual and works closely with clients on investment-property and specialty loan scenarios. Named a D Magazine Best Mortgage Professional in 2026. Licensed in: AZ, CA, CO, FL, MD, MI, PA, TN, TX, VA, WA.",
  },
];

// Real, verifiable proof points (replaces the generic Value / Reliability /
// Experience / Transparent block).
const values = [
  { title: "D Magazine Best 2026", description: "Ray Corado was named a D Magazine Best Mortgage Professional in 2026." },
  { title: "20+ years", description: "More than two decades of banking and mortgage experience." },
  { title: "11 licensed states", description: "Licensed in AZ, CA, CO, FL, MD, MI, PA, TN, TX, VA and WA. NMLS #1848722." },
  { title: "Multiple wholesale lenders", description: "Access to a range of lenders and programs through West Capital Lending, NMLS #1566096." },
];

const loanCategories = [
  { label: "Conventional Fixed Rate Mortgages (FRM)", slug: "conventional-loans", icon: Home },
  { label: "Adjustable Rate Mortgages (ARM)", slug: "conventional-loans", icon: TrendingUp },
  { label: "Refinance Mortgage Loans", slug: "refinance", icon: RefreshCw },
  { label: "FHA Mortgage Loans", slug: "fha-loans", icon: Shield },
  { label: "VA Mortgage Loans", slug: "va-home-loans", icon: Award },
  { label: "Jumbo Loans", slug: "jumbo-loans", icon: Building2 },
  { label: "Home Equity Loans", slug: "home-equity-loans", icon: Landmark },
  { label: "Rehab Mortgage Loans", slug: "rehab-loans", icon: FileText },
];

export default function AboutPage() {
  return (
    <main className="pt-8 overflow-x-hidden">
      <Hero />
      <section className="mx-auto max-w-7xl px-5 pb-12 lg:px-8 lg:pb-16">
        <p className="font-mono text-xs uppercase tracking-[.25em] text-primary">
          About One Nine Homes
        </p>
        <h2 className="mt-6 max-w-4xl text-balance text-5xl font-semibold tracking-[-.05em] sm:text-7xl">
          Your Loan Dream Team
          <span className="text-primary">.</span>
        </h2>
        <p className="mt-8 max-w-2xl text-lg leading-8 text-muted-foreground">
          Welcome to One Nine Homes, powered by West Capital Lending — where your
          financial success is our top priority. As an experienced team of
          lending professionals, we are passionate about helping individuals
          achieve their financial goals through customized loan solutions.
        </p>
      </section>

      {/* Why Choose Us + Mission */}
      <section className="bg-card">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 py-16 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <p className="font-mono text-xs uppercase tracking-[.25em] text-primary">
              Why Choose Us
            </p>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight">
              Seamless home financing with your needs in mind.
            </h2>
            <ul className="mt-6 space-y-4 text-muted-foreground">
              {[
                ["Tailored Loan Solutions", "We work closely with you to identify the right loan product that meets your financial objectives."],
                ["Competitive Rates", "We strive to offer competitive interest rates, keeping your monthly payments manageable."],
                ["Organized Approval Process", "We keep your application organized and moving, with clear next steps at every stage."],
                ["Transparent Communication", "We keep you informed throughout the entire loan process, answering any questions and providing regular updates."],
                ["Exceptional Customer Service", "Our friendly team is always available to provide support and guidance, even after your loan has been funded."],
              ].map(([title, body]) => (
                <li key={title} className="flex gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-primary" />
                  <span>
                    <strong className="text-foreground">{title}:</strong> {body}
                  </span>
                </li>
              ))}
            </ul>
            <Button href="/contact" className="mt-8 self-start">
              Get Started Today <ArrowUpRight className="ml-1 size-4" />
            </Button>
          </div>

          <div className="rounded-2xl border border-border bg-background p-6 sm:p-8">
            <h3 className="font-mono text-xs uppercase tracking-[.25em] text-primary">
              Licensed States
            </h3>
            <div className="mt-4 grid grid-cols-4 gap-3">
              {["AZ", "CA", "CO", "FL", "MD", "MI", "PA", "TN", "TX", "VA", "WA"].map((state) => (
                <span key={state} className="rounded-lg bg-primary/10 px-3 py-2 text-center font-semibold text-primary">
                  {state}
                </span>
              ))}
            </div>

            <div className="mt-6 border-t border-border pt-6">
              <h4 className="text-sm font-medium">Contact Us</h4>
              <div className="mt-3 space-y-2 text-sm text-muted-foreground">
                <a href="tel:+19726083563" className="flex min-h-8 items-center gap-2 hover:text-primary transition-colors">
                  <Phone className="size-4 text-primary" />
                  Office: +1 (972) 608-3563
                </a>
                <a href="mailto:rcorado@westcapitallending.com" className="flex min-h-8 items-center gap-2 hover:text-primary transition-colors">
                  <Mail className="size-4 text-primary" />
                  rcorado@westcapitallending.com
                </a>
                <a href="mailto:info@raycorado.com" className="flex min-h-8 items-center gap-2 hover:text-primary transition-colors">
                  <Mail className="size-4 text-primary" />
                  info@raycorado.com
                </a>
                <p className="flex items-start gap-2">
                  <MapPin className="size-4 text-primary mt-0.5 shrink-0" />
                  <span>
                    {siteConfig.address.street}
                    <br />
                    {siteConfig.address.cityStateZip}
                  </span>
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-border pt-6 text-xs text-muted-foreground">
              <p className="font-medium text-foreground">NMLS #{siteConfig.nmls}</p>
              <p className="mt-1">Licensed in: {licensedStatesText}</p>
              <p className="mt-1">Powered by {siteConfig.companyName}, NMLS #{siteConfig.companyNmls}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted / Why People Choose Us */}
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
        <div className="text-center">
          <p className="font-mono text-xs uppercase tracking-[.25em] text-primary">
            By the numbers
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Why People Choose Us
          </h2>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div key={v.title} className="rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary hover:shadow-lg hover:shadow-primary/5">
              <h3 className="text-lg font-semibold text-primary">{v.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{v.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Loan Programs Quick Links */}
      <section className="bg-card">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
          <div className="text-center">
            <p className="font-mono text-xs uppercase tracking-[.25em] text-primary">
              Our Loan Programs
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Find the right mortgage for you
            </h2>
            <p className="mt-4 text-muted-foreground">
              Whether you&apos;re buying your first home or refinancing, we have a solution.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {loanCategories.map((category) => {
              const program = loanPrograms.find((p) => p.slug === category.slug);
              const Icon = category.icon;
              return (
                <Link
                  key={category.label}
                  href={`/loan-programs/${category.slug}`}
                  className="group rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary hover:shadow-lg hover:shadow-primary/5"
                >
                  <div className="mb-3 rounded-lg bg-primary/10 p-2.5 w-fit text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="font-medium group-hover:text-primary transition-colors">{category.label}</h3>
                  {program && <p className="mt-1 text-xs text-muted-foreground">{program.accent}</p>}
                  <span className="mt-3 inline-flex items-center text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn more <ArrowUpRight className="ml-1 size-3" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
        <div className="text-center">
          <p className="font-mono text-xs uppercase tracking-[.25em] text-primary">
            Meet Your Loan Officer
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Experts you can trust
          </h2>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-1 lg:grid-cols-1 max-w-3xl mx-auto">
          {teamMembers.map((member) => (
            <div key={member.name} className="rounded-3xl border border-border bg-card p-6 sm:p-8 transition-all hover:shadow-xl hover:shadow-primary/5">
              <div className="flex flex-col sm:flex-row items-start gap-5">
                <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full border-2 border-primary/20">
                  <Image src={member.image} alt={member.name} fill className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-semibold">{member.name}</h3>
                  <p className="text-sm font-medium text-primary">{member.title}</p>
                  <p className="text-xs text-muted-foreground">{member.nmls}</p>
                  <div className="mt-3 space-y-1.5 text-sm">
                    <a href={`mailto:${member.email}`} className="flex min-h-8 items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                      <Mail className="size-4 text-primary" />
                      {member.email}
                    </a>
                    <a href={`tel:${member.phone.replace(/[^+\d]/g, "")}`} className="flex min-h-8 items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                      <Phone className="size-4 text-primary" />
                      {member.phone}
                    </a>
                  </div>
                </div>
              </div>
              {member.bio && <p className="mt-5 text-sm leading-6 text-muted-foreground">{member.bio}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* P1: removed the entire "Fun Stats / Loan Bliss" section (invented metrics + slogan) */}

      {/* CTA Section */}
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
        <div className="rounded-3xl bg-gradient-to-r from-[#033DB7] to-[#033DB7] p-8 sm:p-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to start your journey?
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-white/80">
            Let One Nine Homes help you navigate the mortgage process with confidence.
            Contact us today and discover how we can help you reach your financial goals.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              target="_blank"
              rel="noopener noreferrer"
              href={siteConfig.applyUrl}
              className="rounded-full bg-white px-8 py-3.5 font-semibold text-[#033DB7] transition-all hover:scale-105 hover:bg-white/90"
            >
              Apply Now
            </Link>
            <Link href="/loan-programs" className="rounded-full bg-white/10 px-8 py-3.5 font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20">
              View Loan Programs
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}