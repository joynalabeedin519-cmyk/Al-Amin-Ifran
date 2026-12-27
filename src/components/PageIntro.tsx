import { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';

interface PageIntroProps {
  onRevealStart: () => void;
}

const STRIP_DELAYS = [170, 85, 0, 85, 170];

export default function PageIntro({ onRevealStart }: PageIntroProps) {
  const [phase, setPhase] = useState<'enter' | 'release' | 'open' | 'done'>('enter');

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      onRevealStart();
      setPhase('done');
      return;
    }

    const releaseTimer = window.setTimeout(() => {
      setPhase('release');
    }, 1520);

    const openTimer = window.setTimeout(() => {
      setPhase('open');
      onRevealStart();
    }, 1820);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, 2880);

    return () => {
      window.clearTimeout(releaseTimer);
      window.clearTimeout(openTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onRevealStart]);

  if (phase === 'done') return null;

  const isRelease = phase === 'release' || phase === 'open';
  const isOpen = phase === 'open';

  return (
    <div
      aria-hidden="true"
      className={`intro-root fixed inset-0 z-50 overflow-hidden ${
        isOpen ? 'pointer-events-none' : ''
      }`}
    >
      {/* 5 Symmetrical Staggered Obsidian Silk Columns (part from center outward) */}
      <div className="fixed inset-0 flex">
        {STRIP_DELAYS.map((delay, idx) => (
          <div
            key={idx}
            className={`intro-strip relative h-full flex-1 overflow-hidden ${
              isOpen ? 'is-open' : ''
            }`}
            style={{
              transitionDelay: isOpen ? `${delay}ms` : '0ms',
            }}
          >
            {/* Subtle continuous radial horizon spanning across the 5 strips */}
            <div
              className="intro-strip-bg absolute inset-y-0"
              style={{
                width: '500%',
                left: `${-idx * 100}%`,
              }}
            />
            <div className="intro-strip-edge absolute bottom-0 inset-x-0 h-[1.5px]" />
          </div>
        ))}
      </div>

      {/* Concentric Horology Ring Crest & Optical Focus-Pull Lockup */}
      <div
        className={`intro-emblem fixed inset-0 z-20 flex flex-col items-center justify-center px-6 text-center pointer-events-none ${
          isRelease ? 'is-releasing' : ''
        }`}
      >
        {/* Precision SVG Watchmaker Rings */}
        <div className="intro-rings pointer-events-none absolute flex items-center justify-center">
          <svg
            viewBox="0 0 420 420"
            className="w-[min(86vw,440px)] h-[min(86vw,440px)] overflow-visible"
            fill="none"
          >
            {/* Soft outer halo ring */}
            <circle
              cx="210"
              cy="210"
              r="196"
              stroke="rgba(212, 175, 122, 0.14)"
              strokeWidth="0.75"
              className="intro-ring-outer"
            />
            {/* Main crisp drawn gold arc */}
            <circle
              cx="210"
              cy="210"
              r="168"
              stroke="url(#introGoldStroke)"
              strokeWidth="1.2"
              strokeLinecap="round"
              pathLength="100"
              className="intro-ring-draw"
            />
            {/* Slow counter-rotating fine dashed bezel */}
            <circle
              cx="210"
              cy="210"
              r="152"
              stroke="rgba(230, 204, 164, 0.28)"
              strokeWidth="1"
              strokeDasharray="2 9"
              className="intro-ring-spin"
            />
            {/* 4 crisp cardinal hairline ticks */}
            <g stroke="rgba(230, 204, 164, 0.6)" strokeWidth="1" className="intro-ticks">
              <line x1="210" y1="30" x2="210" y2="46" />
              <line x1="210" y1="374" x2="210" y2="390" />
              <line x1="30" y1="210" x2="46" y2="210" />
              <line x1="374" y1="210" x2="390" y2="210" />
            </g>
            <defs>
              <linearGradient id="introGoldStroke" x1="0" y1="0" x2="420" y2="420" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#E6CCA4" stopOpacity="0.95" />
                <stop offset="50%" stopColor="#D4AF7A" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#E6CCA4" stopOpacity="0.9" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Soft Ambient Golden Core Glow */}
        <div className="intro-core-glow pointer-events-none absolute" />

        {/* Center Typography inside the Ring */}
        <div className="relative z-10 flex flex-col items-center">
          <span className="intro-edition font-mono text-[10px] sm:text-[10.5px] tracking-[0.28em] text-[#D4AF7A]/80 mb-3.5">
            PORTFOLIO · DHAKA
          </span>

          <div className="intro-focus-title font-display text-[clamp(2.1rem,6.6vw,4.15rem)] font-semibold tracking-[-0.028em] text-[#F5F4F0] leading-[1.08] px-2">
            Al Amin{' '}
            <span className="font-serif italic font-normal text-[#D4AF7A]">
              Ifran
            </span>
          </div>

          {/* Expanding Golden Horizon Line with Shimmer Glint */}
          <div className="relative mt-4 h-[1px] w-36 sm:w-52 overflow-hidden bg-gradient-to-r from-transparent via-[#D4AF7A]/55 to-transparent intro-horizon">
            <div className="intro-horizon-glint absolute inset-y-0 w-20 bg-gradient-to-r from-transparent via-[#FFFFFF]/90 to-transparent" />
          </div>

          <p className="intro-focus-sub mt-4 font-serif italic text-[13px] sm:text-[15px] text-[#E6CCA4]/88 tracking-[0.02em] leading-snug max-w-[34ch]">
            {PROFILE.roles.join(' · ')}
          </p>
        </div>
      </div>
    </div>
  );
}
