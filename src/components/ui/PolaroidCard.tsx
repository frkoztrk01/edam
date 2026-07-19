"use client";

import Image from "next/image";
import { motion } from "motion/react";
import type { AlbumPhoto } from "@/content/site.config";
import { albumImageUnoptimized } from "@/lib/albumImage";

export type PolaroidCardProps = {
  photo: AlbumPhoto;
  onOpen: (photo: AlbumPhoto) => void;
  reducedMotion: boolean;
};

export function PolaroidCard({ photo, onOpen, reducedMotion }: PolaroidCardProps) {
  const baseRotate = photo.rotation;

  return (
    <motion.button
      type="button"
      layout={false}
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      whileHover={
        reducedMotion
          ? undefined
          : { rotate: 0, scale: 1.05, boxShadow: "0 18px 40px rgba(155, 28, 60, 0.18)" }
      }
      whileTap={{ scale: 0.98 }}
      style={{ rotate: `${baseRotate}deg` }}
      onClick={() => onOpen(photo)}
      className="group w-full max-w-[220px] cursor-pointer select-none rounded-sm bg-white p-3 pb-6 text-left shadow-lg ring-1 ring-black/5 transition-shadow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500"
      aria-label="Fotoğrafı büyüt"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-rose-100">
        <Image
          src={photo.src}
          alt=""
          fill
          sizes="220px"
          unoptimized={albumImageUnoptimized(photo.src)}
          className="object-cover transition duration-500 group-hover:brightness-[1.06]"
        />
      </div>
    </motion.button>
  );
}
