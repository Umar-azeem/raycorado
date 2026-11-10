import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import { Phone, Mail, MapPin, Coffee, Clock, Smile } from "lucide-react";
import { loanPrograms } from "@/app/data/loanPrograms";
import { Hero } from "@/components/Hero";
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

export const metadata = { title: "About Us | RC Homes" };

const teamMembers = [
  {
    name: "Ray Corado",
    title: "Branch Manager, LO & REI",
    email: "rcorado@westcapitallending.com",
    phone: "+1 (972) 608-3563",
    phone2: "+1 (214) 923-8221",
    nmls: "NMLS# 1848722",
    image: "/img/ray.jpg",
    bio: "With over 20 years of experience in the mortgage industry, Ray Corado brings a background in financial analysis and accounting to every client relationship. As Branch Manager, Loan Originator, and Real Estate Investor, Ray leads RC Homes with a commitment to transparency, integrity, and helping individuals and families achieve their homeownership goals across AZ, CA, CO, FL, MD, MI, PA, TN, TX, VA, and WA.",
  },
];

const values = [
  {
    title: "Value",
    description: "We add value in every interaction, every time.",
  },
  {
    title: "Reliability",
    description: "To be the best in the industry, trust is paramount.",
  },
  {
    title: "Experience",
    description: "Our experienced staff is second to none.",
  },
  {
    title: "Transparent",
    description: "The whole truth, and nothing but the truth…about your loan.",
  },
];

const stats = [
  { icon: Coffee, value: "5,000+", label: "Cups of Coffee Consumed" },
  { icon: Clock, value: "10,000+", label: "Hours Working a Loan" },
  { icon: Smile, value: "1,000+", label: "Smiles Generated" },
];

const loanCategories = [
  { label: "Conventional Fixed Rate Mortgages (FRM)", slug: "fixed-rate-frm-loans", icon: Home },
  { label: "Adjustable Rate Mortgages (ARM)", slug: "adjustable-rate-arm-loans", icon: TrendingUp },
  { label: "Refinance Mortgage Loans", slug: "refinance", icon: RefreshCw },
  { label: "FHA Mortgage Loans", slug: "fha-loans", icon: Shield },
  { label: "VA Mortgage Loans", slug: "va-home-loans", icon: Award },
  { label: "Jumbo Loans", slug: "jumbo-loans", icon: Building2 },
  { label: "Home Equity Loans", slug: "home-equity-loans", icon: Landmark },
  { label: "Rehab Mortgage Loans", slug: "rehab-loans", icon: FileText },
];

export default function AboutPage() {
  return (
    <main className="pt-36 overflow-x-hidden">
      <Hero />

      {/* Intro */}
      <section className="mx-auto max-w-7xl px-5 pb-12 lg:px-8 lg:pb-16">
        <p className="font-mono text-xs uppercase tracking-[.25em] text-primary">
          About RC Homes
        </p>
        <h1 className="mt-6 max-w-4xl text-balance text-5xl font-semibold tracking-[-.05em] sm:text-7xl">
          Your Loan Dream Team
          <span className="text-primary">.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-8 text-muted-foreground">
          Welcome to RC Homes powered by West Capital Lending — where your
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
                ["Fast Approval Process", "Our streamlined application and approval process ensures a hassle-free borrowing experience."],
                ["Transparent Communication", "We keep you informed throughout the entire loan process, answering any questions and providing regular updates."],
                ["Exceptional Customer Service", "Our friendly team is always available to provide support and guidance, even after your loan has been funded."],
              ].map(([title, body]) => (
                <li key={title} className="flex gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-primary" />
                  <span>
                    <strong className="text-foreground">{title}:</strong>{" "}
                    {body}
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
              {["AZ", "CA", "CO", "FL", "MD", "MI", "PA", "TN", "TX", "VA", "WA"].map(
                (state) => (
                  <span
                    key={state}
                    className="rounded-lg bg-primary/10 px-3 py-2 text-center font-semibold text-primary"
                  >
                    {state}
                  </span>
                ),
              )}
            </div>

            <div className="mt-6 border-t border-border pt-6">
              <h4 className="text-sm font-medium">Contact Us</h4>
              <div className="mt-3 space-y-2 text-sm text-muted-foreground">
                <a
                  href="tel:+19726083563"
                  className="flex items-center gap-2 hover:text-primary transition-colors"
                >
                  <Phone className="size-4 text-primary" />
                  Office: +1 (972) 608-3563
                </a>
                <a
                  href="tel:+12149238221"
                  className="flex items-center gap-2 hover:text-primary transition-colors"
                >
                  <Phone className="size-4 text-primary" />
                  Mobile: +1 (214) 923-8221
                </a>
                <a
                  href="mailto:rcorado@westcapitallending.com"
                  className="flex items-center gap-2 hover:text-primary transition-colors"
                >
                  <Mail className="size-4 text-primary" />
                  rcorado@westcapitallending.com
                </a>
                <a
                  href="mailto:info@raycorado.com"
                  className="flex items-center gap-2 hover:text-primary transition-colors"
                >
                  <Mail className="size-4 text-primary" />
                  info@raycorado.com
                </a>
                <p className="flex items-start gap-2">
                  <MapPin className="size-4 text-primary mt-0.5 shrink-0" />
                  <span>
                    17911 Von Karman Ave, Suite 400
                    <br />
                    Irvine, CA 92614
                  </span>
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-border pt-6 text-xs text-muted-foreground">
              <p className="font-medium text-foreground">NMLS# 1848722</p>
              <p className="mt-1">
                Licensed in: AZ, CA, CO, FL, MD, MI, PA, TN, TX, VA, WA
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted / Why People Choose Us */}
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
        <div className="text-center">
          <p className="font-mono text-xs uppercase tracking-[.25em] text-primary">
            Trusted, Tried and True
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Why People Choose Us
          </h2>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div
              key={v.title}
              className="rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary hover:shadow-lg hover:shadow-primary/5"
            >
              <h3 className="text-lg font-semibold text-primary">{v.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {v.description}
              </p>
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
              Whether you&apos;re buying your first home or refinancing, we have
              a solution.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {loanCategories.map((category) => {
              const program = loanPrograms.find(
                (p) => p.slug === category.slug,
              );
              const Icon = category.icon;
              return (
                <Link
                  key={category.slug}
                  href={`/loan-programs/${category.slug}`}
                  className="group rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary hover:shadow-lg hover:shadow-primary/5"
                >
                  <div className="mb-3 rounded-lg bg-primary/10 p-2.5 w-fit text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="font-medium group-hover:text-primary transition-colors">
                    {category.label}
                  </h3>
                  {program && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      {program.accent}
                    </p>
                  )}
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
            <div
              key={member.name}
              className="rounded-3xl border border-border bg-card p-6 sm:p-8 transition-all hover:shadow-xl hover:shadow-primary/5"
            >
              <div className="flex flex-col sm:flex-row items-start gap-5">
                <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full border-2 border-primary/20">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-semibold">{member.name}</h3>
                  <p className="text-sm font-medium text-primary">
                    {member.title}
                  </p>
                  <p className="text-xs text-muted-foreground">{member.nmls}</p>
                  <div className="mt-3 space-y-1.5 text-sm">
                    <a
                      href={`mailto:${member.email}`}
                      className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Mail className="size-4 text-primary" />
                      {member.email}
                    </a>
                    <a
                      href={`tel:${member.phone.replace(/[^+\d]/g, "")}`}
                      className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Phone className="size-4 text-primary" />
                      {member.phone}
                    </a>
                    {member.phone2 && (
                      <a
                        href={`tel:${member.phone2.replace(/[^+\d]/g, "")}`}
                        className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Phone className="size-4 text-primary/70" />
                        {member.phone2}
                      </a>
                    )}
                  </div>
                </div>
              </div>
              {member.bio && (
                <p className="mt-5 text-sm leading-6 text-muted-foreground">
                  {member.bio}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Fun Stats */}
      <section className="bg-card">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24 text-center">
          <p className="font-mono text-xs uppercase tracking-[.25em] text-primary">
            We&apos;re All About Helping You Reach Loan Bliss
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            By the numbers.
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {stats.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="rounded-2xl border border-border bg-background p-8"
              >
                <Icon className="mx-auto size-8 text-primary" />
                <p className="mt-4 text-4xl font-bold tracking-tight">
                  {value}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
        <div className="rounded-3xl bg-gradient-to-r from-[#6507E9] to-[#33007a] p-8 sm:p-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to start your journey?
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-white/80">
            Let RC Homes help you navigate the mortgage process with confidence.
            Contact us today and discover how we can help you reach your
            financial goals.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="rounded-full bg-white px-8 py-3.5 font-semibold text-[#6507E9] transition-all hover:scale-105 hover:bg-white/90"
            >
              Apply Now
            </Link>
            <Link
              href="/loan-programs"
              className="rounded-full bg-white/10 px-8 py-3.5 font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
            >
              View Loan Programs
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}