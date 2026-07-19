"use client";

import { motion } from "motion/react";
import { siteConfig } from "@/content/site.config";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { HeartIcon } from "@/components/ui/HeartIcon";

const view = { once: true, amount: 0.25 } as const;

type FallingHeart = {
  id: string;
  left: string;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
};

const FALLING_HEARTS: FallingHeart[] = [
  { id: "fh1", left: "6%", size: 14, duration: 12, delay: 0, drift: 18, opacity: 0.22 },
  { id: "fh2", left: "16%", size: 18, duration: 14, delay: 1.4, drift: -22, opacity: 0.18 },
  { id: "fh3", left: "28%", size: 11, duration: 11, delay: 2.6, drift: 14, opacity: 0.24 },
  { id: "fh4", left: "38%", size: 16, duration: 13.5, delay: 0.8, drift: -10, opacity: 0.2 },
  { id: "fh5", left: "48%", size: 12, duration: 12.5, delay: 3.2, drift: 22, opacity: 0.18 },
  { id: "fh6", left: "58%", size: 20, duration: 15, delay: 1.9, drift: -16, opacity: 0.18 },
  { id: "fh7", left: "70%", size: 14, duration: 13, delay: 2.4, drift: 10, opacity: 0.22 },
  { id: "fh8", left: "80%", size: 11, duration: 11.5, delay: 0.4, drift: -20, opacity: 0.24 },
  { id: "fh9", left: "90%", size: 17, duration: 14.5, delay: 1.7, drift: 16, opacity: 0.2 },
];

function FallingHearts({ reduced }: { reduced: boolean }) {
  if (reduced) return null;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {FALLING_HEARTS.map((h) => (
        <motion.span
          key={h.id}
          className="absolute -top-10 text-rose-300"
          style={{ left: h.left, width: h.size, height: h.size, opacity: h.opacity }}
          initial={{ y: "-10vh", x: 0, rotate: 0 }}
          animate={{
            y: "110vh",
            x: [0, h.drift, 0, -h.drift, 0],
            rotate: [0, 18, -10, 14, 0],
          }}
          transition={{
            duration: h.duration,
            repeat: Infinity,
            ease: "linear",
            delay: h.delay,
            times: [0, 0.25, 0.5, 0.75, 1],
          }}
        >
          <HeartIcon className="h-full w-full" />
        </motion.span>
      ))}
    </div>
  );
}

function BackgroundLayers({ reduced }: { reduced: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-cream via-rose-50/70 to-cream" />
      <motion.div
        className="absolute -left-24 top-[12%] h-[22rem] w-[22rem] rounded-full bg-rose-300/30 blur-3xl md:h-[28rem] md:w-[28rem]"
        animate={reduced ? undefined : { x: [0, 24, 0], y: [0, -18, 0], scale: [1, 1.05, 1] }}
        transition={
          reduced ? undefined : { duration: 22, repeat: Infinity, ease: "easeInOut" }
        }
      />
      <motion.div
        className="absolute -right-20 bottom-[10%] h-[20rem] w-[20rem] rounded-full bg-gold/25 blur-3xl md:h-[26rem] md:w-[26rem]"
        animate={reduced ? undefined : { x: [0, -22, 0], y: [0, 26, 0], scale: [1, 1.08, 1] }}
        transition={
          reduced ? undefined : { duration: 24, repeat: Infinity, ease: "easeInOut" }
        }
      />
      <motion.div
        className="absolute left-1/2 top-1/3 h-48 w-48 -translate-x-1/2 rounded-full bg-rose-400/15 blur-3xl md:h-64 md:w-64"
        animate={reduced ? undefined : { opacity: [0.45, 0.8, 0.45], scale: [1, 1.1, 1] }}
        transition={
          reduced ? undefined : { duration: 6, repeat: Infinity, ease: "easeInOut" }
        }
      />
    </div>
  );
}

function GiantHeartBackdrop({ reduced }: { reduced: boolean }) {
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-1/2 -z-0 -translate-x-1/2 -translate-y-1/2 text-rose-200/35"
      style={{ width: "min(58vw, 20rem)", height: "min(58vw, 20rem)" }}
      animate={
        reduced
          ? undefined
          : { scale: [1, 1.06, 1, 1.04, 1], opacity: [0.35, 0.55, 0.35, 0.5, 0.35] }
      }
      transition={
        reduced
          ? undefined
          : {
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, 0.18, 0.5, 0.7, 1],
            }
      }
    >
      <HeartIcon className="h-full w-full" />
    </motion.div>
  );
}

function Kicker({ text, reduced }: { text: string; reduced: boolean }) {
  return (
    <motion.div
      className="flex items-center justify-center gap-2 text-rose-500"
      initial={reduced ? false : { opacity: 0, y: -6 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={view}
      transition={{ duration: 0.6 }}
    >
      <span className="h-px w-8 bg-gradient-to-r from-transparent to-rose-400/70 md:w-12" />
      <motion.span
        animate={reduced ? undefined : { scale: [1, 1.22, 1] }}
        transition={
          reduced ? undefined : { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <HeartIcon className="h-3 w-3" />
      </motion.span>
      <p className="text-[0.62rem] font-semibold uppercase tracking-[0.32em] md:text-[0.7rem]">
        {text}
      </p>
      <motion.span
        animate={reduced ? undefined : { scale: [1, 1.22, 1] }}
        transition={
          reduced
            ? undefined
            : { duration: 1.6, repeat: Infinity, ease: "easeInOut", delay: 0.3 }
        }
      >
        <HeartIcon className="h-3 w-3" />
      </motion.span>
      <span className="h-px w-8 bg-gradient-to-l from-transparent to-rose-400/70 md:w-12" />
    </motion.div>
  );
}

function InitialsHeart({
  left,
  right,
  reduced,
}: {
  left: string;
  right: string;
  reduced: boolean;
}) {
  return (
    <motion.div
      className="relative mx-auto mt-3 flex h-16 w-16 items-center justify-center sm:mt-4 sm:h-[4.5rem] sm:w-[4.5rem] md:mt-5 md:h-20 md:w-20"
      initial={reduced ? false : { opacity: 0, scale: 0.85 }}
      whileInView={reduced ? undefined : { opacity: 1, scale: 1 }}
      viewport={view}
      transition={{ type: "spring", stiffness: 140, damping: 18, delay: 0.2 }}
    >
      {!reduced && (
        <motion.span
          aria-hidden
          className="absolute inset-0 rounded-full bg-rose-300/35 blur-2xl"
          animate={{ opacity: [0.4, 0.9, 0.4], scale: [0.95, 1.1, 0.95] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
      <motion.div
        className="relative h-full w-full text-rose-500 drop-shadow-[0_14px_22px_rgba(232,90,122,0.4)]"
        animate={
          reduced
            ? undefined
            : { scale: [1, 1.08, 1, 1.06, 1] }
        }
        transition={
          reduced
            ? undefined
            : {
                duration: 2.2,
                repeat: Infinity,
                ease: "easeInOut",
                times: [0, 0.2, 0.5, 0.7, 1],
              }
        }
      >
        <HeartIcon className="h-full w-full" />
        <span className="absolute inset-0 flex items-center justify-center gap-0.5 font-display text-base font-bold text-white drop-shadow sm:text-lg md:text-xl">
          <span>{left}</span>
          <span className="text-[0.6rem] opacity-80 sm:text-xs">&amp;</span>
          <span>{right}</span>
        </span>
      </motion.div>
    </motion.div>
  );
}

function LoveLetter({ reduced }: { reduced: boolean }) {
  const { letter, signature } = siteConfig.final;
  return (
    <motion.article
      className="relative mx-auto mt-3 w-full max-w-md sm:mt-4 md:mt-5 md:max-w-lg"
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={view}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        aria-hidden
        className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-rose-300/30 via-transparent to-gold/25 blur-lg"
      />
      <div className="relative overflow-hidden rounded-2xl border border-rose-200/70 bg-gradient-to-br from-white via-rose-50/35 to-white p-px shadow-[0_14px_32px_-18px_rgba(155,28,60,0.28)]">
        <div className="relative rounded-2xl bg-white/95 px-3.5 py-4 backdrop-blur-sm sm:px-5 sm:py-5 md:px-6 md:py-5">
          <span
            aria-hidden
            className="pointer-events-none absolute right-3 top-3 font-display text-3xl leading-none text-rose-200/80 md:right-4 md:top-4 md:text-4xl"
          >
            “
          </span>
          <motion.span
            aria-hidden
            className="absolute -right-1 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-rose-500 text-white shadow-md shadow-rose-500/25 md:h-8 md:w-8"
            initial={reduced ? false : { rotate: -16, scale: 0.9, opacity: 0 }}
            whileInView={reduced ? undefined : { rotate: -8, scale: 1, opacity: 1 }}
            viewport={view}
            transition={{ delay: 0.3, type: "spring", stiffness: 180, damping: 14 }}
          >
            <HeartIcon className="h-3 w-3 md:h-3.5 md:w-3.5" />
          </motion.span>

          <p className="font-display text-sm font-medium text-rose-800 md:text-base">
            {letter.greeting}
          </p>

          <div className="mt-2 space-y-1.5 text-[0.75rem] leading-snug text-rose-800/90 sm:text-[0.8125rem] md:mt-2.5 md:space-y-2 md:text-sm md:leading-relaxed">
            {letter.paragraphs.map((line, i) => (
              <motion.p
                key={i}
                initial={reduced ? false : { opacity: 0, y: 10 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                viewport={view}
                transition={{
                  duration: 0.55,
                  delay: 0.12 + i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {line}
              </motion.p>
            ))}
          </div>

          <p className="mt-2.5 text-[0.78rem] italic text-rose-700/85 md:mt-3 md:text-sm">
            {letter.closing}
          </p>

          <div className="mt-1 flex items-baseline gap-1.5">
            <span
              className="font-display text-xl italic font-semibold text-rose-700 md:text-2xl"
              style={{
                fontFamily:
                  'var(--font-display), "Snell Roundhand", "Apple Chancery", cursive',
              }}
            >
              {signature}
            </span>
            <motion.span
              className="text-rose-500"
              animate={reduced ? undefined : { scale: [1, 1.2, 1] }}
              transition={
                reduced ? undefined : { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
              }
            >
              <HeartIcon className="h-3 w-3" />
            </motion.span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function FinalSection() {
  const reduced = usePrefersReducedMotion();
  const { kicker, title, subtitle, name, message, initials } = siteConfig.final;

  return (
    <section
      id="final"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-x-hidden overflow-y-auto border-t border-rose-200/40 px-4 py-4 sm:px-6 sm:py-6 md:py-8"
      aria-labelledby="final-heading"
    >
      <BackgroundLayers reduced={reduced} />
      <GiantHeartBackdrop reduced={reduced} />
      <FallingHearts reduced={reduced} />

      <div className="relative z-10 mx-auto w-full max-w-xl shrink-0 text-center md:max-w-2xl">
        <Kicker text={kicker} reduced={reduced} />

        <motion.h2
          id="final-heading"
          className="mt-2.5 font-display text-[clamp(1.35rem,5vw,2.5rem)] font-semibold leading-[1.05] tracking-tight text-rose-800 sm:mt-3 md:mt-4"
          initial={reduced ? false : { opacity: 0, y: 18 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={view}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          {title}
          <br />
          <motion.span
            className="italic"
            initial={reduced ? false : { opacity: 0, x: -10 }}
            whileInView={reduced ? undefined : { opacity: 1, x: 0 }}
            viewport={view}
            transition={{ delay: 0.35, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {subtitle}
          </motion.span>
        </motion.h2>

        <motion.div
          className="mt-2.5 sm:mt-3 md:mt-4"
          initial={reduced ? false : { opacity: 0, scale: 0.95 }}
          whileInView={reduced ? undefined : { opacity: 1, scale: 1 }}
          viewport={view}
          transition={{
            delay: 0.55,
            type: "spring",
            stiffness: 110,
            damping: 18,
          }}
        >
          <p className="text-[0.6rem] font-semibold uppercase tracking-[0.32em] text-rose-500/85 sm:text-[0.65rem] sm:tracking-[0.38em]">
            Hep — ve sadece —
          </p>
          {reduced ? (
            <p className="mt-1 font-display text-[clamp(1.6rem,7vw,3rem)] font-semibold leading-none text-rose-700 sm:mt-1.5">
              {name}
            </p>
          ) : (
            <motion.p
              className="mt-1 inline-block bg-clip-text font-display text-[clamp(1.6rem,7vw,3rem)] font-semibold leading-none text-transparent sm:mt-1.5"
              style={{
                backgroundImage:
                  "linear-gradient(125deg, #7f1d3a 0%, #e85a7a 38%, #d4a857 52%, #e85a7a 68%, #9b1c3c 100%)",
                backgroundSize: "220% 220%",
              }}
              animate={{ backgroundPosition: ["0% 40%", "100% 60%", "0% 40%"] }}
              transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
            >
              {name}
            </motion.p>
          )}
          <motion.span
            aria-hidden
            className="mx-auto mt-1.5 block h-0.5 w-20 rounded-full bg-gradient-to-r from-transparent via-rose-400/80 to-transparent sm:mt-2 md:w-28"
            initial={reduced ? false : { scaleX: 0 }}
            whileInView={reduced ? undefined : { scaleX: 1 }}
            viewport={view}
            transition={{ delay: 0.95, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.div>

        <motion.p
          className="mt-2.5 font-display text-sm text-rose-800/95 sm:mt-3 sm:text-base md:text-lg"
          initial={reduced ? false : { opacity: 0 }}
          whileInView={reduced ? undefined : { opacity: 1 }}
          viewport={view}
          transition={{ delay: 1.05, duration: 0.7 }}
        >
          {message}
        </motion.p>

        <LoveLetter reduced={reduced} />

        <InitialsHeart left={initials.left} right={initials.right} reduced={reduced} />

        <motion.p
          className="mt-2 text-[0.6rem] font-medium uppercase tracking-[0.32em] text-rose-500/80 sm:mt-2.5 sm:text-[0.65rem] sm:tracking-[0.38em]"
          initial={reduced ? false : { opacity: 0 }}
          whileInView={reduced ? undefined : { opacity: 1 }}
          viewport={view}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          Sonsuza dek
        </motion.p>
      </div>
    </section>
  );
}
