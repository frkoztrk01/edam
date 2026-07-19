"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { siteConfig } from "@/content/site.config";
import type { AlbumPhoto } from "@/content/site.config";
import { PolaroidCard } from "@/components/ui/PolaroidCard";
import { useUnlock } from "@/hooks/useUnlock";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { albumImageUnoptimized } from "@/lib/albumImage";

export function AlbumSection() {
  const { unlocked } = useUnlock();
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState<AlbumPhoto | null>(null);

  const onOpen = useCallback((photo: AlbumPhoto) => {
    if (!unlocked) return;
    setActive(photo);
  }, [unlocked]);

  const close = useCallback(() => setActive(null), []);

  const locked = !unlocked;

  return (
    <section
      id="album"
      className="scroll-mt-8 px-6 py-20 md:py-28"
      aria-labelledby="album-heading"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="album-heading"
          className="text-center font-display text-3xl text-rose-800 md:text-4xl"
        >
          Bizden kareler
        </h2>
        <div className="relative mt-14">
          <div
            className={`grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-4 ${
              locked ? "pointer-events-none select-none blur-sm" : ""
            }`}
            aria-hidden={locked}
          >
            {siteConfig.album.map((photo) => (
              <div key={photo.src} className="flex justify-center">
                <PolaroidCard
                  photo={photo}
                  onOpen={onOpen}
                  reducedMotion={reduced}
                />
              </div>
            ))}
          </div>

          {locked && (
            <div
              data-testid="album-lock"
              className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-3xl bg-cream/55 px-6 text-center backdrop-blur-[2px]"
            >
              <p className="max-w-sm rounded-2xl border border-rose-200 bg-white/95 px-6 py-4 text-sm font-medium text-rose-800 shadow-lg">
                {siteConfig.challenge.albumLockedHint}
              </p>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            role="dialog"
            aria-modal
            aria-label="Fotoğraf"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.div
              layout
              initial={reduced ? false : { scale: 0.94, opacity: 0 }}
              animate={reduced ? undefined : { scale: 1, opacity: 1 }}
              exit={reduced ? undefined : { scale: 0.96, opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="relative max-h-[90vh] w-full max-w-md overflow-hidden rounded-2xl bg-white p-4 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={close}
                className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-lg text-white transition hover:bg-black/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                aria-label="Kapat"
              >
                ×
              </button>
              <div className="relative mt-6 aspect-[4/5] w-full">
                <Image
                  src={active.src}
                  alt=""
                  fill
                  className="rounded-lg object-cover"
                  sizes="(max-width: 768px) 100vw, 400px"
                  priority
                  unoptimized={albumImageUnoptimized(active.src)}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
