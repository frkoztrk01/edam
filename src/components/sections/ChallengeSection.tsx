"use client";

import { useCallback, useState } from "react";
import { siteConfig } from "@/content/site.config";
import { EscapingButton } from "@/components/ui/EscapingButton";
import { burstBirthdayConfetti } from "@/lib/confetti";
import { useUnlock } from "@/hooks/useUnlock";

export function ChallengeSection() {
  const { unlock } = useUnlock();
  const [tauntIndex, setTauntIndex] = useState(0);
  const [busy, setBusy] = useState(false);

  const taunts = siteConfig.challenge.escapeTaunts;

  const onEscape = useCallback(() => {
    setTauntIndex((i) => (i + 1) % taunts.length);
  }, [taunts.length]);

  const onYes = async () => {
    if (busy) return;
    setBusy(true);
    try {
      await burstBirthdayConfetti();
    } finally {
      unlock();
      setBusy(false);
    }
  };

  return (
    <section
      id="challenge"
      className="scroll-mt-8 px-6 py-20 md:py-28"
      aria-labelledby="challenge-heading"
    >
      <div className="mx-auto max-w-2xl rounded-3xl border border-rose-200/80 bg-white/80 p-8 shadow-xl backdrop-blur-md md:p-12">
        <h2
          id="challenge-heading"
          className="text-center font-display text-3xl text-rose-800 md:text-4xl"
        >
          {siteConfig.challenge.question}
        </h2>
        <p className="mt-3 text-center text-sm text-rose-700/80">
          {taunts[tauntIndex]}
        </p>
        <div className="mt-10 flex flex-col items-center gap-6">
          <button
            type="button"
            data-testid="challenge-yes"
            disabled={busy}
            onClick={onYes}
            className="rounded-full bg-rose-500 px-10 py-4 text-base font-semibold text-white shadow-lg shadow-rose-500/25 transition hover:bg-rose-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700 disabled:opacity-60"
          >
            {siteConfig.challenge.yes}
          </button>
          <EscapingButton
            label={siteConfig.challenge.no}
            onEscape={onEscape}
          />
        </div>
      </div>
    </section>
  );
}
