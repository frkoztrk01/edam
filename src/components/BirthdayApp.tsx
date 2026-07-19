"use client";

import { UnlockProvider } from "@/hooks/useUnlock";
import { HeartParticles } from "@/components/ui/HeartParticles";
import { HeroSection } from "@/components/sections/HeroSection";
import { ChallengeSection } from "@/components/sections/ChallengeSection";
import { AlbumSection } from "@/components/sections/AlbumSection";
import { TimelineSection } from "@/components/sections/TimelineSection";
import { FactsSection } from "@/components/sections/FactsSection";
import { MiniGameSection } from "@/components/sections/MiniGameSection";
import { FinalSection } from "@/components/sections/FinalSection";

export function BirthdayApp() {
  return (
    <UnlockProvider>
      <div className="relative min-h-screen overflow-x-hidden bg-cream">
        <HeartParticles />
        <div className="relative z-10">
          <HeroSection />
          <ChallengeSection />
          <AlbumSection />
          <TimelineSection />
          <MiniGameSection />
          <FactsSection />
          <FinalSection />
        </div>
      </div>
    </UnlockProvider>
  );
}
