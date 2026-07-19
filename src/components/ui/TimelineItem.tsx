"use client";

import Image from "next/image";
import { motion } from "motion/react";
import type { TimelineEntry } from "@/content/site.config";
import { albumImageUnoptimized } from "@/lib/albumImage";

export type TimelineItemProps = {
  entry: TimelineEntry;
  index: number;
  reducedMotion: boolean;
};

export function TimelineItem({ entry, index, reducedMotion }: TimelineItemProps) {
  const isLeft = index % 2 === 0;

  const initial = reducedMotion
    ? undefined
    : {
        opacity: 0,
        x: isLeft ? -40 : 40,
        y: 28,
        scale: 0.96,
        filter: "blur(8px)",
      };
  const animate = reducedMotion
    ? undefined
    : { opacity: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)" };

  return (
    <div
      className={`relative flex w-full ${
        isLeft ? "md:justify-start" : "md:justify-end"
      } justify-center`}
    >
      <motion.span
        aria-hidden
        className="absolute top-1/2 hidden h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-rose-500 shadow ring-2 ring-rose-200 md:block"
        style={{ left: "50%" }}
        initial={reducedMotion ? false : { scale: 0, opacity: 0 }}
        whileInView={reducedMotion ? undefined : { scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      />

      <motion.article
        initial={initial}
        whileInView={animate}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        whileHover={reducedMotion ? undefined : { y: -4 }}
        className="group relative w-full max-w-md overflow-hidden rounded-3xl border border-rose-200/80 bg-white shadow-xl md:max-w-[calc(50%-2.25rem)]"
      >
        {entry.photo && (
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-rose-100">
            <motion.div
              className="absolute inset-0"
              initial={reducedMotion ? false : { scale: 1.12 }}
              whileInView={reducedMotion ? undefined : { scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src={entry.photo}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 420px"
                unoptimized={albumImageUnoptimized(entry.photo)}
                className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
              />
            </motion.div>
          </div>
        )}
      </motion.article>
    </div>
  );
}
