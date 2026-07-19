"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { siteConfig } from "@/content/site.config";
import { EscapingButton } from "@/components/ui/EscapingButton";
import { burstMiniConfetti } from "@/lib/confetti";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function MiniGameSection() {
  const reduced = usePrefersReducedMotion();
  const cfg = siteConfig.miniGame;
  const [won, setWon] = useState(false);
  const [tauntIndex, setTauntIndex] = useState(0);
  const [busy, setBusy] = useState(false);

  const onEscape = useCallback(() => {
    setTauntIndex((i) => (i + 1) % cfg.escapeTaunts.length);
  }, [cfg.escapeTaunts.length]);

  const onWin = async () => {
    if (busy || won) return;
    setBusy(true);
    try {
      await burstMiniConfetti();
      setWon(true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section
      id="mini-game"
      className="scroll-mt-8 px-6 py-20 md:py-24"
      aria-labelledby="mini-game-heading"
    >
      <h2 id="mini-game-heading" className="sr-only">
        Bonus mini oyun
      </h2>
      <div className="mx-auto max-w-2xl rounded-3xl border border-gold/35 bg-gradient-to-br from-white/95 via-rose-50/40 to-white/90 p-8 shadow-xl backdrop-blur-md md:p-12">
        <p className="text-center text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-rose-500/90">
          {cfg.kicker}
        </p>

        <AnimatePresence mode="wait">
          {!won ? (
            <motion.div
              key="play"
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={reduced ? undefined : { opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
            >
              <h2
                className="mt-4 text-center font-display text-2xl text-rose-800 md:text-3xl"
              >
                {cfg.question}
              </h2>
              <p className="mt-3 text-center text-sm text-rose-700/85">
                {cfg.escapeTaunts[tauntIndex]}
              </p>
              <div className="mt-10 flex flex-col items-center gap-6">
                <button
                  type="button"
                  data-testid="minigame-yes"
                  disabled={busy}
                  onClick={onWin}
                  className="rounded-full bg-gradient-to-r from-rose-500 to-rose-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-rose-500/20 transition hover:from-rose-600 hover:to-rose-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700 disabled:opacity-60"
                >
                  {cfg.yes}
                </button>
                <EscapingButton label={cfg.no} onEscape={onEscape} />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="won"
              initial={reduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={reduced ? undefined : { opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 22 }}
              className="mt-8 text-center"
              role="status"
              aria-live="polite"
            >
              <p className="font-display text-2xl text-rose-800 md:text-3xl">
                {cfg.winTitle}
              </p>
              <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-rose-800/88">
                {cfg.winSubtitle}
              </p>
              <p className="mt-6 font-display text-sm text-gold">♥</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
