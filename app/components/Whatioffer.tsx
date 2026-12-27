"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Award,
  CheckCircle,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Landmark,
  KeyRound,
  Home as HomeIcon,
  Phone,
  Clock,
  Shield,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const AUTOPLAY_MS = 6000;

const portfolioSlides = [
  {
    id: 1,
    title: "Seamless Home Financing",
    icon: Award,
    description:
      "With over 20 years of experience, Ray Corado and his team help you navigate the complex world of mortgage financing — from first-time homebuyers to seasoned real estate investors.",
    details: [
      "Expert guidance with your needs in mind",
      "Competitive rates & favorable terms",
      "Background in financial analysis & accounting",
      "Free consultation — +1 (972) 608-3563",
    ],
    image: "/img/hero.png",
    imageAlt: "Model house and keys on a table while two people shake hands",
  },
  {
    id: 2,
    title: "Loan Programs That Fit",
    icon: Landmark,
    description:
      "We work with you every step of the way to find the best loan options — whether you're purchasing your first home or leveraging equity as an investor.",
    details: [
      "Conventional Loans — Freddie Mac, Fannie Mae",
      "Government Loans — FHA & VA",
      "Competitive rates — Fixed & ARM products",
      "Clear timelines and regular updates",
    ],
    image: "/img/home.jpg",
    imageAlt: "Modern white two-story homes with large windows",
  },
  {
    id: 3,
    title: "A Simple Purchase Process",
    icon: KeyRound,
    description:
      "Buying a home should feel manageable. We guide you through a clear, organized process from first conversation to keys in hand.",
    details: [
      "01 — Get a PreQual Letter & know your budget",
      "02 — Choose Your Home with your realtor or ours",
      "03 — Make the Offer — we support your financing",
      "04 — Close and get your keys",
    ],
    image: "/img/we.jpg",
    imageAlt: "Smiling family of four sitting together on a sofa",
  },
  {
    id: 4,
    title: "Leverage the Equity in Your Home",
    icon: HomeIcon,
    description:
      "Whether it's paying off debt or performing home improvements, leverage the equity in your home to achieve your goals — your next financial goal starts here.",
    details: [
      "Home Improvement — pool, kitchen, or bathroom",
      "Studying Abroad — fund college or your master's",
      "Travels & Vacation — get some well-deserved rest",
      "Small Business, Baby & Adoption — grow your family",
    ],
    image: "/img/tes3.jpg",
    imageAlt: "Bright open-plan office with desks and chairs",
  },
];

const WhatIOffer = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const total = portfolioSlides.length;

  const goTo = useCallback(
    (index: number) => setCurrentSlide(((index % total) + total) % total),
    [total],
  );
  const nextSlide = useCallback(() => goTo(currentSlide + 1), [currentSlide, goTo]);
  const prevSlide = useCallback(() => goTo(currentSlide - 1), [currentSlide, goTo]);

  useEffect(() => {
    if (isPaused) return;
    const id = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % total);
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [isPaused, total]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") nextSlide();
    if (e.key === "ArrowLeft") prevSlide();
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      {/* ── Section Header ── */}
      <div className="text-center mb-10 md:mb-14">
        <p className="font-mono text-xs uppercase tracking-[.25em] text-primary mb-2">
          One Nine Homes
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-foreground">
          Restoring Hope in <span className="text-primary">Homeownership</span>
        </h2>
        <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
          Let us partner with you in purchasing your first home. We can work
          with your existing realtor or recommend one.
        </p>
        <div className="w-24 h-1 bg-primary mx-auto mt-4 rounded-full" />
      </div>

      {/* ── Carousel ── */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="What we offer"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        className="bg-card rounded-2xl shadow-xl border border-border p-6 md:p-8 mb-12 outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <div className="relative overflow-hidden rounded-xl">
          <div
            className="flex motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {portfolioSlides.map((slide, index) => {
              const Icon = slide.icon;
              const isActive = index === currentSlide;
              return (
                <div
                  key={slide.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${total}`}
                  aria-hidden={!isActive}
                  className="w-full flex-shrink-0 p-4 md:p-6"
                >
                  <div className="grid md:grid-cols-2 gap-6 items-center">
                    {/* LEFT: Text */}
                    <div className="flex flex-col items-center md:items-start text-center md:text-left">
                      <div className="mb-4 p-4 bg-primary/10 rounded-2xl">
                        <Icon className="w-12 h-12 text-primary" aria-hidden />
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-3">
                        {slide.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                        {slide.description}
                      </p>
                      <ul className="space-y-2 w-full max-w-md">
                        {slide.details.map((detail) => (
                          <li
                            key={detail}
                            className="flex items-center gap-2 text-sm text-muted-foreground"
                          >
                            <CheckCircle
                              size={16}
                              className="text-primary flex-shrink-0"
                              aria-hidden
                            />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* RIGHT: Image */}
                    <div className="relative w-full aspect-[3/4] md:aspect-square flex items-center justify-center mt-6 md:mt-0">
                      <div className="absolute inset-0 bg-[#013BB6] rounded-3xl md:rounded-[40px] transform md:-rotate-3 scale-105 z-0" />
                      <div className="relative z-10 w-full h-full rounded-2xl overflow-hidden shadow-xl">
                        <Image
                          src={slide.image}
                          alt={slide.imageAlt}
                          fill
                          sizes="(min-width: 768px) 50vw, 100vw"
                          className="object-cover"
                          priority={index === 0}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        {/* Controls */}
        <div className="flex items-center justify-center gap-4 mt-6">
          <button
            onClick={prevSlide}
            className="flex size-11 items-center justify-center rounded-full border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 text-muted-foreground"
            aria-label="Previous slide"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="flex gap-0" role="tablist" aria-label="Select slide">
            {portfolioSlides.map((slide, index) => (
              <button
                key={slide.id}
                onClick={() => goTo(index)}
                role="tab"
                aria-selected={currentSlide === index}
                aria-label={`Go to slide ${index + 1}: ${slide.title}`}
                className="group flex h-11 min-w-11 items-center justify-center"
              >
                <span
                  className={`block h-2.5 rounded-full transition-all duration-300 ${
                    currentSlide === index
                      ? "w-8 bg-primary"
                      : "w-2.5 bg-muted-foreground/40 group-hover:bg-muted-foreground"
                  }`}
                />
              </button>
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="flex size-11 items-center justify-center rounded-full border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 text-muted-foreground"
            aria-label="Next slide"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* ── Trust strip (from site process section) ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {[
          { icon: Sparkles, label: "Competitive Rates" },
          { icon: Clock, label: "Clear Timelines" },
          { icon: Shield, label: "Secure Process" },
          { icon: Phone, label: "Licensed in 11 States" },
        ].map(({ icon: Ico, label }) => (
          <div
            key={label}
            className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card"
          >
            <Ico className="w-5 h-5 text-primary" aria-hidden />
            <span className="text-sm font-medium text-foreground">{label}</span>
          </div>
        ))}
      </div>

      {/* ── CTA ── */}
      <div className="text-center">
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 hover:scale-105 shadow-lg shadow-primary/25"
        >
          Get Your Free Consultation
          <ArrowRight size={18} />
        </Link>
        <p className="mt-3 text-xs text-muted-foreground">
          Or call{" "}
          <a href="tel:+19726083563" className="inline-block py-2 text-primary font-medium">
            +1 (972) 608-3563
          </a>
        </p>
      </div>
    </section>
  );
};

export default WhatIOffer;