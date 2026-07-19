"use client";

import { useCallback, useState } from "react";
import { motion } from "motion/react";
import type { FactEntry } from "@/content/site.config";

export type FactCardProps = {
  fact: FactEntry;
  reducedMotion: boolean;
};

export function FactCard({ fact, reducedMotion }: FactCardProps) {
  const [flipped, setFlipped] = useState(false);

  const toggle = useCallback(() => {
    setFlipped((v) => !v);
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label={`${fact.front}. Çevirmek için etkinleştir.`}
      onClick={toggle}
      onKeyDown={onKeyDown}
      className="h-40 cursor-pointer perspective-[1000px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500"
    >
      <motion.div
        className="relative h-full w-full"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={
          reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 220, damping: 22 }
        }
      >
        <div
          className="absolute inset-0 flex items-center justify-center rounded-2xl border border-rose-200 bg-rose-50 p-4 text-center shadow-md backface-hidden"
          style={{ backfaceVisibility: "hidden" }}
        >
          <span className="font-display text-lg text-rose-800">{fact.front}</span>
        </div>
        <div
          className="absolute inset-0 flex items-center justify-center rounded-2xl border border-gold/40 bg-cream p-4 text-center shadow-md"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <span className="text-sm leading-relaxed text-rose-800/90">{fact.back}</span>
        </div>
      </motion.div>
    </div>
  );
}
