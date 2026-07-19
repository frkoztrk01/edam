/**
 * SSR-safe confetti burst from three horizontal origins.
 */
export async function burstBirthdayConfetti(): Promise<void> {
  if (typeof window === "undefined") return;

  const { default: confetti } = await import("canvas-confetti");

  const count = 200;
  const defaults = {
    origin: { y: 0.65 },
    zIndex: 9999,
    disableForReducedMotion: true,
  };

  const fire = (
    particleRatio: number,
    opts: Omit<NonNullable<Parameters<typeof confetti>[0]>, "particleCount">,
  ) => {
    confetti({
      ...defaults,
      ...opts,
      particleCount: Math.floor(count * particleRatio),
    });
  };

  fire(0.25, { spread: 26, startVelocity: 55, origin: { x: 0.1, y: 0.65 } });
  window.setTimeout(() => {
    fire(0.2, { spread: 60, origin: { x: 0.5, y: 0.65 } });
  }, 150);
  window.setTimeout(() => {
    fire(0.25, { spread: 26, startVelocity: 55, origin: { x: 0.9, y: 0.65 } });
  }, 300);
}

/** İkinci oyun için daha hafif tek patlama */
export async function burstMiniConfetti(): Promise<void> {
  if (typeof window === "undefined") return;

  const { default: confetti } = await import("canvas-confetti");

  confetti({
    particleCount: 90,
    spread: 70,
    origin: { x: 0.5, y: 0.55 },
    startVelocity: 38,
    zIndex: 9999,
    disableForReducedMotion: true,
    colors: ["#e85a7a", "#fbd0d9", "#d4a857", "#fff5f7"],
  });
  window.setTimeout(() => {
    confetti({
      particleCount: 45,
      spread: 100,
      origin: { x: 0.5, y: 0.6 },
      scalar: 0.85,
      zIndex: 9999,
      disableForReducedMotion: true,
      colors: ["#e85a7a", "#d4a857"],
    });
  }, 120);
}
