import { MotionConfig } from 'motion/react';
import { AuroraBackground } from './components/AuroraBackground';
import { HeroSection } from './components/HeroSection';
import { ActionButtons } from './components/ActionButtons';
import { SkaleSignature } from './components/SkaleSignature';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] w-full overflow-x-clip text-white">
        {/* Continuous animated Green Aurora universe shared across the entire page */}
        <AuroraBackground />

        {/* Centered mobile-first experience shell (480px–520px max content column on desktop) */}
        <div className="relative z-10 mx-auto flex min-h-[100dvh] w-full max-w-[540px] flex-col">
          <HeroSection />

          <main className="mx-auto flex w-full max-w-[496px] flex-1 flex-col justify-between px-4 pb-6 sm:px-5">
            <ActionButtons />
            <SkaleSignature />
          </main>
        </div>
      </div>
    </MotionConfig>
  );
}
