"use client";

import { siteConfig } from "@/content/site.config";
import { FactCard } from "@/components/ui/FactCard";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function FactsSection() {
  const reduced = usePrefersReducedMotion();

  return (
    <section
      id="facts"
      className="scroll-mt-8 px-6 py-20 md:py-28"
      aria-labelledby="facts-heading"
    >
      <div className="mx-auto max-w-5xl">
        <h2
          id="facts-heading"
          className="text-center font-display text-3xl text-rose-800 md:text-4xl"
        >
          Kartlar
        </h2>
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.facts.map((fact) => (
            <FactCard key={fact.front} fact={fact} reducedMotion={reduced} />
          ))}
        </div>
      </div>
    </section>
  );
}
