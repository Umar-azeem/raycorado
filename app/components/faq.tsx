"use client";

import React, { useState } from "react";
import type { Dictionary } from "@/lib/i18n";
import { Plus, Minus } from "lucide-react";

function Faq({ t }: { t: Dictionary["home"]["faq"] }) {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
      <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr]">
        {/* Left Side */}
        <div>
          <p className="font-mono text-xs uppercase tracking-[.25em] text-primary">
            {t.eyebrow}
          </p>
          <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
            {t.title}
          </h2>
          <p className="mt-5 text-md font-semibold tracking-tight sm:text-lg">
            {t.body}
          </p>
        </div>

        {/* Right Side - FAQ Accordion */}
        <div className="space-y-2">
          {t.items.map(({ q: question, a: answer }, i) => (
            <div
              key={question}
              className="rounded-2xl border border-border bg-card/50 transition-all hover:border-primary/30"
            >
              <button
                onClick={() => setActive(active === i ? null : i)}
                aria-expanded={active === i}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium transition-colors hover:text-primary sm:px-6"
              >
                <span>{question}</span>
                {active === i ? (
                  <Minus className="size-5 shrink-0 text-primary" />
                ) : (
                  <Plus className="size-5 shrink-0 text-muted-foreground group-hover:text-primary" />
                )}
              </button>
              {active === i && (
                <div className="animate-in fade-in slide-in-from-top-2 duration-200">
                  <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground sm:px-6">
                    {answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Faq;