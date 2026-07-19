"use client";

import { siteConfig } from "@/content/site.config";
import { TimelineItem } from "@/components/ui/TimelineItem";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function TimelineSection() {
  const reduced = usePrefersReducedMotion();

  return (
    <section
      id="timeline"
      className="scroll-mt-8 px-6 py-20 md:py-28"
      aria-labelledby="timeline-heading"
    >
      <div className="mx-auto max-w-4xl">
        <h2
          id="timeline-heading"
          className="text-center font-display text-3xl text-rose-800 md:text-4xl"
        >
          Beraber geçen zamanlarımız
        </h2>
        <div className="relative mt-16">
          <div
            className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-rose-200 via-rose-400 to-rose-200 md:block"
            aria-hidden
          />
          <div className="relative flex flex-col gap-16 md:gap-24">
            {siteConfig.timeline.map((entry, index) => (
              <TimelineItem
                key={`${entry.title}-${index}`}
                entry={entry}
                index={index}
                reducedMotion={reduced}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
