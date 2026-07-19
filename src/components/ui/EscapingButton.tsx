"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const PADDING = 12;
const FLEE_DISTANCE = 80;

type Point = { x: number; y: number };

function distance(a: Point, b: Point): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.hypot(dx, dy);
}

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

export type EscapingButtonProps = {
  label: string;
  className?: string;
  onEscape?: () => void;
};

export function EscapingButton({
  label,
  className,
  onEscape,
}: EscapingButtonProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [pos, setPos] = useState<Point>({ x: 40, y: 40 });
  const lastJumpRef = useRef(0);

  const measureAndPlaceCenter = useCallback(() => {
    const container = containerRef.current;
    const button = buttonRef.current;
    if (!container || !button) return;
    const c = container.getBoundingClientRect();
    const b = button.getBoundingClientRect();
    const cx = (c.width - b.width) / 2;
    const cy = (c.height - b.height) / 2;
    setPos({
      x: clamp(cx, PADDING, c.width - b.width - PADDING),
      y: clamp(cy, PADDING, c.height - b.height - PADDING),
    });
  }, []);

  useLayoutEffect(() => {
    measureAndPlaceCenter();
  }, [measureAndPlaceCenter]);

  useLayoutEffect(() => {
    const ro = new ResizeObserver(() => {
      measureAndPlaceCenter();
    });
    if (containerRef.current) {
      ro.observe(containerRef.current);
    }
    return () => ro.disconnect();
  }, [measureAndPlaceCenter]);

  const fleeFrom = useCallback(
    (pointer: Point) => {
      if (prefersReducedMotion) return;

      const container = containerRef.current;
      const button = buttonRef.current;
      if (!container || !button) return;

      const c = container.getBoundingClientRect();
      const b = button.getBoundingClientRect();
      const bw = b.width;
      const bh = b.height;

      const buttonCenter: Point = {
        x: b.left + bw / 2,
        y: b.top + bh / 2,
      };

      if (distance(pointer, buttonCenter) >= FLEE_DISTANCE) {
        return;
      }

      const now = performance.now();
      if (now - lastJumpRef.current < 120) return;
      lastJumpRef.current = now;

      const cw = c.width;
      const ch = c.height;

      const candidates: Point[] = [
        { x: PADDING, y: PADDING },
        { x: cw - bw - PADDING, y: PADDING },
        { x: PADDING, y: ch - bh - PADDING },
        { x: cw - bw - PADDING, y: ch - bh - PADDING },
        { x: (cw - bw) / 2, y: PADDING },
        { x: (cw - bw) / 2, y: ch - bh - PADDING },
        { x: PADDING, y: (ch - bh) / 2 },
        { x: cw - bw - PADDING, y: (ch - bh) / 2 },
      ];

      let best = candidates[0]!;
      let bestScore = -1;

      for (const cand of candidates) {
        const center: Point = {
          x: c.left + cand.x + bw / 2,
          y: c.top + cand.y + bh / 2,
        };
        const score = distance(pointer, center);
        if (score > bestScore) {
          bestScore = score;
          best = cand;
        }
      }

      setPos(best);
      onEscape?.();
    },
    [onEscape, prefersReducedMotion],
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    fleeFrom({ x: e.clientX, y: e.clientY });
  };

  const handlePointerEnterButton = (e: React.PointerEvent<HTMLButtonElement>) => {
    fleeFrom({ x: e.clientX, y: e.clientY });
  };

  if (prefersReducedMotion) {
    return (
      <button
        type="button"
        disabled
        title="Bu soruda hayır seçeneği yok"
        className={`cursor-not-allowed rounded-full border-2 border-rose-200 bg-white/80 px-6 py-3 text-sm font-semibold text-rose-300 opacity-70 ${className ?? ""}`}
      >
        {label}
      </button>
    );
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      className="relative min-h-[200px] w-full max-w-lg touch-none md:min-h-[240px]"
    >
      <motion.button
        ref={buttonRef}
        type="button"
        layout={false}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
        }}
        animate={{ x: pos.x, y: pos.y }}
        transition={{ type: "spring", stiffness: 520, damping: 28, mass: 0.35 }}
        onPointerEnter={handlePointerEnterButton}
        className={`rounded-full border-2 border-rose-400 bg-white px-6 py-3 text-sm font-semibold text-rose-600 shadow-md will-change-transform ${className ?? ""}`}
      >
        {label}
      </motion.button>
    </div>
  );
}
