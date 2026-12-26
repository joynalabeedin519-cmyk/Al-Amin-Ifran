import { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';

interface PageIntroProps {
  onRevealStart: () => void;
}

export default function PageIntro({ onRevealStart }: PageIntroProps) {
  const [phase, setPhase] = useState<'enter' | 'leave' | 'done'>('enter');

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      onRevealStart();
      setPhase('done');
      return;
    }

    const leaveTimer = window.setTimeout(() => {
      setPhase('leave');
      onRevealStart();
    }, 980);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, 1820);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onRevealStart]);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`intro-curtain fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B0D0F] ${
        phase === 'leave' ? 'is-leaving pointer-events-none' : ''
      }`}
    >
      <div className="flex flex-col items-center px-6 text-center">
        <div className="intro-mark font-display text-[clamp(2.2rem,6vw,3.4rem)] font-semibold tracking-[-0.03em] text-[#F5F4F0] leading-none">
          {PROFILE.shortMark}
        </div>
        <div className="intro-hairline mt-4 h-[1.5px] w-24 sm:w-28 bg-gradient-to-r from-[#D4AF7A] via-[#E6CCA4] to-[#D4AF7A]/60" />
        <p className="intro-caption mt-3.5 font-serif italic text-[16px] sm:text-[18px] text-[#E6CCA4] tracking-[0.01em]">
          {PROFILE.name}
        </p>
      </div>
    </div>
  );
}
