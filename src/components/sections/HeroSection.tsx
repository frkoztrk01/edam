"use client";

import { motion } from "motion/react";
import { siteConfig } from "@/content/site.config";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

function FloatingOrbs({ reduced }: { reduced: boolean }) {
  if (reduced) {
    return (
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-rose-200/35 blur-3xl" />
        <div className="absolute -right-20 bottom-1/4 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
      </div>
    );
  }

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <motion.div
        className="absolute -left-32 top-[18%] h-[28rem] w-[28rem] rounded-full bg-gradient-to-br from-rose-300/45 via-rose-200/20 to-transparent blur-3xl"
        animate={{ x: [0, 36, 0], y: [0, -28, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-28 top-[40%] h-[22rem] w-[22rem] rounded-full bg-gradient-to-bl from-gold/30 to-rose-200/15 blur-3xl"
        animate={{ x: [0, -24, 0], y: [0, 32, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[8%] left-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-rose-400/15 blur-3xl"
        animate={{ opacity: [0.35, 0.6, 0.35], scale: [1, 1.15, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

function Sparkle({ className, delay }: { className: string; delay: number }) {
  return (
    <motion.span
      aria-hidden
      className={`pointer-events-none absolute text-gold/70 ${className}`}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: [0, 1, 0.4, 1, 0], scale: [0.6, 1, 0.85, 1.1, 0.6] }}
      transition={{
        duration: 3.2,
        repeat: Infinity,
        delay,
        ease: "easeInOut",
      }}
    >
      ✦
    </motion.span>
  );
}

export function HeroSection() {
  const reduced = usePrefersReducedMotion();
  const { kicker, greetingLead, name, subtitle, whisperLines } = siteConfig.hero;

  return (
    <section className="relative flex min-h-[92vh] flex-col items-center justify-center overflow-hidden px-5 pb-20 pt-28 text-center md:min-h-[95vh] md:px-8">
      <FloatingOrbs reduced={reduced} />

      {!reduced && (
        <>
          <Sparkle className="left-[10%] top-[22%] text-lg md:text-xl" delay={0} />
          <Sparkle className="right-[12%] top-[30%] text-sm md:text-base" delay={1.1} />
          <Sparkle className="left-[18%] bottom-[28%] text-sm" delay={2} />
          <Sparkle className="right-[20%] bottom-[22%] text-lg" delay={0.6} />
        </>
      )}

      <div className="relative z-10 flex max-w-4xl flex-col items-center">
        <motion.p
          className="max-w-md text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-rose-600/90 sm:text-xs sm:tracking-[0.38em]"
          initial={reduced ? false : { opacity: 0, y: -8 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {kicker}
        </motion.p>

        <motion.div
          className="mt-10 md:mt-12"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-display text-2xl font-medium text-rose-800/88 md:text-3xl lg:text-4xl">
            {greetingLead}
          </p>
          <div className="relative mt-2 md:mt-3">
            <motion.h1
              className="relative font-display text-[clamp(3.25rem,12vw,7.5rem)] font-semibold leading-[0.95] tracking-tight"
              initial={reduced ? false : { opacity: 0, scale: 0.94 }}
              animate={reduced ? undefined : { opacity: 1, scale: 1 }}
              transition={{
                delay: 0.28,
                type: "spring",
                stiffness: 120,
                damping: 18,
              }}
              aria-label={`${greetingLead} ${name}`}
            >
              {reduced ? (
                <span className="bg-gradient-to-br from-rose-700 via-rose-600 to-rose-800 bg-clip-text text-transparent">
                  {name}
                </span>
              ) : (
                <motion.span
                  className="inline-block bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(125deg, #7f1d3a 0%, #e85a7a 38%, #d4a857 52%, #e85a7a 68%, #9b1c3c 100%)",
                    backgroundSize: "220% 220%",
                  }}
                  animate={{
                    backgroundPosition: ["0% 40%", "100% 60%", "0% 40%"],
                  }}
                  transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  {name}
                </motion.span>
              )}
            </motion.h1>
            <motion.span
              aria-hidden
              className="absolute -bottom-1 left-1/2 h-1 w-[min(12rem,55vw)] -translate-x-1/2 rounded-full bg-gradient-to-r from-transparent via-rose-400/80 to-transparent md:-bottom-2 md:h-1.5"
              initial={reduced ? false : { scaleX: 0, opacity: 0 }}
              animate={reduced ? undefined : { scaleX: 1, opacity: 1 }}
              transition={{ delay: 0.75, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </motion.div>

        <motion.p
          className="mt-10 max-w-lg text-base leading-relaxed text-rose-800/88 md:mt-12 md:text-lg md:leading-relaxed"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
        >
          {subtitle}
        </motion.p>

        <ul className="mt-8 flex max-w-lg flex-col gap-3 md:mt-10">
          {whisperLines.map((line, i) => (
            <motion.li
              key={line}
              className="font-display text-sm italic text-rose-700/75 md:text-base"
              initial={reduced ? false : { opacity: 0, x: i % 2 === 0 ? -12 : 12 }}
              animate={reduced ? undefined : { opacity: 1, x: 0 }}
              transition={{
                delay: 0.85 + i * 0.14,
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <span className="text-gold/90">“</span>
              {line}
              <span className="text-gold/90">”</span>
            </motion.li>
          ))}
        </ul>

        <motion.div
          className="mt-16 flex flex-col items-center gap-3 md:mt-24"
          initial={reduced ? false : { opacity: 0 }}
          animate={reduced ? undefined : { opacity: 1 }}
          transition={{ delay: 1.35, duration: 0.5 }}
          aria-hidden
        >
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-rose-600/70">
            Devam etmek için
          </span>
          <motion.span
            className="flex h-11 w-7 items-start justify-center rounded-full border-2 border-rose-400/55 bg-white/40 pt-2 shadow-sm backdrop-blur-sm"
            animate={reduced ? undefined : { y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          >
            <motion.span
              className="block h-2 w-2 rounded-full bg-rose-500"
              animate={reduced ? undefined : { y: [0, 10, 0], opacity: [1, 0.35, 1] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            />
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}
