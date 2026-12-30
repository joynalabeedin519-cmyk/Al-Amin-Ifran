import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  ArrowUp,
  Instagram,
  Facebook,
  Send,
  X,
} from 'lucide-react';
import HangingIdCard from './components/HangingIdCard';
import PageIntro from './components/PageIntro';
import Reveal from './components/Reveal';
import {
  PROFILE,
  PERSONAL_DETAILS,
  SKILL_AREAS,
  CORE_SUBJECTS,
  PROJECTS,
  type SkillArea,
} from './data/profile';

type FilterCategory = 'all' | SkillArea['category'];

const FILTER_OPTIONS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'All Areas' },
  { id: 'development', label: 'Development' },
  { id: 'coding', label: 'Coding & Tools' },
  { id: 'design', label: 'Design & Editing' },
  { id: 'security', label: 'Cybersecurity' },
];

export default function App() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [isTelegramModalOpen, setIsTelegramModalOpen] = useState(false);
  const [copiedTelegram, setCopiedTelegram] = useState(false);
  const [introReady, setIntroReady] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const handleIntroReveal = useCallback(() => {
    setIntroReady(true);
  }, []);

  useEffect(() => {
    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const bar = progressBarRef.current;
      if (!bar) return;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateProgress);
    };
    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!isEmailModalOpen && !isTelegramModalOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsEmailModalOpen(false);
        setIsTelegramModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isEmailModalOpen, isTelegramModalOpen]);

  const visibleSkills =
    activeFilter === 'all'
      ? SKILL_AREAS
      : SKILL_AREAS.filter((area) => area.category === activeFilter);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.social.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.social.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopiedEmail(true);
        window.setTimeout(() => setCopiedEmail(false), 2200);
      } catch {
        // Silent fallback
      }
      document.body.removeChild(textarea);
    }
  };

  const handleCopyTelegram = async () => {
    const value = '@al_amin_ifran';
    try {
      await navigator.clipboard.writeText(value);
      setCopiedTelegram(true);
      window.setTimeout(() => setCopiedTelegram(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopiedTelegram(true);
        window.setTimeout(() => setCopiedTelegram(false), 2200);
      } catch {
        // Silent fallback
      }
      document.body.removeChild(textarea);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="top" className="min-h-screen mesh-canvas text-[#F5F4F0] relative overflow-x-clip">
      {/* Editorial opening curtain reveal */}
      <PageIntro onRevealStart={handleIntroReveal} />

      {/* Zone-disciplined Top Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0D1012]/80 backdrop-blur-md">
        <div
          ref={progressBarRef}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-1px] left-0 right-0 h-[1.5px] origin-left bg-gradient-to-r from-[#D4AF7A]/70 via-[#E6CCA4] to-[#D4AF7A]"
          style={{ transform: 'scaleX(0)' }}
        />
        <div className="max-w-[1200px] mx-auto px-4 sm:px-10 h-16 flex items-center justify-between gap-4 sm:gap-8">
          <a
            href="#top"
            className="font-display text-[17px] sm:text-[18px] font-semibold tracking-tight text-[#F5F4F0] whitespace-nowrap shrink-0"
          >
            {PROFILE.shortMark}
          </a>

          <nav
            className="hidden md:flex items-center gap-7 text-[14px] font-medium text-[#A6A6AB]"
            aria-label="Primary navigation"
          >
            <a
              href="#about"
              className="hover:text-[#D4AF7A] transition-colors whitespace-nowrap shrink-0"
            >
              About
            </a>
            <a
              href="#skills"
              className="hover:text-[#D4AF7A] transition-colors whitespace-nowrap shrink-0"
            >
              Skills
            </a>
            <a
              href="#projects"
              className="hover:text-[#D4AF7A] transition-colors whitespace-nowrap shrink-0"
            >
              Projects
            </a>
            <a
              href="#education"
              className="hover:text-[#D4AF7A] transition-colors whitespace-nowrap shrink-0"
            >
              Education
            </a>
            <a
              href="#contact"
              className="hover:text-[#D4AF7A] transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          <a
            href="#contact"
            className="px-3.5 sm:px-4 py-2 text-[12.5px] sm:text-[13px] font-medium text-[#0B0B0C] bg-[#D4AF7A] hover:bg-[#E6CCA4] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6CCA4]"
          >
            Get in Touch
          </a>
        </div>
      </header>

      <main className="relative z-10 overflow-x-clip">
        {/* Hero Split Section with Corner-Anchored Hanging ID Card */}
        <section className="relative z-20 max-w-[1200px] mx-auto px-4 sm:px-10 pb-14 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-start">
            {/* Left Typographic Column */}
            <div className="lg:col-span-7 pt-2 sm:pt-12 lg:pt-24 order-2 lg:order-1 min-w-0">
              <h1
                style={{ transitionDelay: '120ms' }}
                className={`hero-reveal ${introReady ? 'is-ready' : ''} font-display font-semibold tracking-[-0.03em] text-[#F5F4F0] leading-[1.04] text-balance text-[clamp(2.35rem,5.4vw,4.5rem)]`}
              >
                Al Amin{' '}
                <span className="font-serif italic font-normal text-[#D4AF7A]">
                  Ifran
                </span>
              </h1>

              <p
                style={{ transitionDelay: '210ms' }}
                className={`hero-reveal ${introReady ? 'is-ready' : ''} mt-3 sm:mt-4 font-serif italic text-[clamp(1.1rem,2vw,1.5rem)] text-[#E6CCA4] leading-snug`}
              >
                {PROFILE.roles.join(' · ')}
              </p>

              <p
                style={{ transitionDelay: '290ms' }}
                className={`hero-reveal ${introReady ? 'is-ready' : ''} mt-5 sm:mt-6 max-w-[56ch] text-[15px] sm:text-[16px] leading-[1.7] text-[#C4C4C9]`}
              >
                {PROFILE.bio}
              </p>

              <div
                style={{ transitionDelay: '370ms' }}
                className={`hero-reveal ${introReady ? 'is-ready' : ''} mt-7 sm:mt-9 flex flex-wrap items-center gap-3`}
              >
                <a
                  href="#about"
                  className="px-5 py-2.5 text-[14px] font-medium text-[#0B0B0C] bg-[#D4AF7A] hover:bg-[#E6CCA4] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6CCA4]"
                >
                  View Full Profile
                </a>
                <button
                  type="button"
                  onClick={() => setIsEmailModalOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-medium text-[#F5F4F0] bg-white/[0.06] hover:bg-white/[0.12] border border-white/14 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF7A]"
                >
                  <Mail className="w-4 h-4 text-[#D4AF7A]" />
                  Send Email
                </button>
              </div>
            </div>

            {/* Right Corner-Hung Interactive Lanyard ID Card */}
            <div
              className={`hero-card-reveal ${introReady ? 'is-ready' : ''} relative z-30 lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end min-w-0 w-full`}
            >
              <HangingIdCard />
            </div>
          </div>

          {/* Full-Width Key Facts Strip Below Hero Split */}
          <div
            style={{ transitionDelay: '460ms' }}
            className={`hero-reveal ${introReady ? 'is-ready' : ''} mt-12 lg:mt-16 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-x-6 sm:gap-x-8 gap-y-6`}
          >
            <div className="min-w-0">
              <div className="font-mono text-[11px] tracking-[0.06em] text-[#8A8A91]">Education</div>
              <div className="mt-1 font-serif italic text-[18px] sm:text-[19px] text-[#F5F4F0]">
                Class 12, Science
              </div>
              <div className="text-[13px] text-[#A6A6AB] tabular-nums">
                HSC 2027 · Dhaka Board
              </div>
            </div>
            <div className="min-w-0">
              <div className="font-mono text-[11px] tracking-[0.06em] text-[#8A8A91]">Date of Birth</div>
              <div className="mt-1 font-display text-[16px] sm:text-[17px] font-semibold text-[#F5F4F0] tabular-nums">
                February 20, 2008
              </div>
              <div className="text-[13px] text-[#A6A6AB]">Islam</div>
            </div>
            <div className="min-w-0">
              <div className="font-mono text-[11px] tracking-[0.06em] text-[#8A8A91]">Blood Group</div>
              <div className="mt-1 font-mono text-[16px] sm:text-[17px] font-medium text-[#D4AF7A] tabular-nums">
                A+ (A Positive)
              </div>
              <div className="text-[13px] text-[#A6A6AB]">Personal record</div>
            </div>
            <div className="min-w-0">
              <div className="font-mono text-[11px] tracking-[0.06em] text-[#8A8A91]">Core Focus</div>
              <div className="mt-1 font-serif italic text-[18px] sm:text-[19px] text-[#E6CCA4]">
                Code &amp; Security
              </div>
              <div className="text-[13px] text-[#A6A6AB]">
                Web, Apps &amp; Design
              </div>
            </div>
          </div>
        </section>

        {/* Section 1: About & Personal Details */}
        <section
          id="about"
          className="border-t border-white/10 bg-[#101417]/62 overflow-x-clip"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-10 py-16 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <Reveal className="lg:col-span-5 min-w-0">
              <p className="font-mono text-[12px] tracking-[0.06em] text-[#D4AF7A]">
                01. Introduction
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-tight text-[#F5F4F0] leading-[1.15] text-balance">
                About &amp;{' '}
                <span className="font-serif italic font-normal text-[#E6CCA4]">
                  Personal Details
                </span>
              </h2>
              <p className="mt-5 text-[15px] sm:text-[15.5px] leading-[1.72] text-[#B8B8BE]">
                {PROFILE.extendedBio}
              </p>
              <p className="mt-4 text-[15px] sm:text-[15.5px] leading-[1.72] text-[#B8B8BE]">
                Whether designing a clean visual card, writing responsive front-end
                code, or studying system vulnerabilities from a defensive
                perspective, I value clarity, restraint, and practical craft.
              </p>
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-7 min-w-0">
              <dl className="divide-y divide-white/10 border-t border-b border-white/10">
                {PERSONAL_DETAILS.map((row) => (
                  <div
                    key={row.label}
                    className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-6 min-w-0"
                  >
                    <dt className="text-[13.5px] text-[#8A8A91] shrink-0">
                      {row.label}
                    </dt>
                    <dd className="text-[14.5px] sm:text-[15px] font-medium text-[#F5F4F0] tabular-nums flex flex-wrap items-center gap-2.5 sm:justify-end sm:text-right min-w-0">
                      <span className="break-all sm:break-normal">{row.value}</span>
                      {row.copyable && (
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-[12px] font-medium text-[#D4AF7A] bg-white/[0.06] hover:bg-white/[0.12] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF7A]"
                          aria-label="Copy email address"
                        >
                          {copiedEmail ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              Copy
                            </>
                          )}
                        </button>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>

        {/* Section 2: Skills & Areas of Work */}
        <section id="skills" className="border-t border-white/10 overflow-x-clip">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-10 py-16 sm:py-20 lg:py-24">
            <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 min-w-0">
              <div className="min-w-0">
                <p className="font-mono text-[12px] tracking-[0.06em] text-[#D4AF7A]">
                  02. Capabilities
                </p>
                <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-tight text-[#F5F4F0] leading-[1.15]">
                  Skills &amp;{' '}
                  <span className="font-serif italic font-normal text-[#E6CCA4]">
                    Areas of Work
                  </span>
                </h2>
              </div>

              {/* Filter tabs: clean wrap on mobile (all visible, no scroll trap), single row on desktop */}
              <div className="w-full lg:w-auto min-w-0">
                <div
                  className="flex flex-wrap lg:flex-nowrap items-center gap-1.5 p-1.5 bg-white/[0.05] border border-white/10 rounded-xl w-full lg:w-auto"
                  role="tablist"
                  aria-label="Filter skill areas"
                >
                  {FILTER_OPTIONS.map((opt) => {
                    const isActive = activeFilter === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveFilter(opt.id)}
                        className={`px-3 py-2 sm:py-1.5 text-[12.5px] font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#D4AF7A] ${
                          isActive
                            ? 'bg-[#D4AF7A] text-[#0B0B0C] shadow-sm'
                            : 'text-[#A6A6AB] hover:text-[#F5F4F0] hover:bg-white/[0.05]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={80} className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-8">
              {visibleSkills.map((area, idx) => (
                <article
                  key={`${activeFilter}-${area.id}`}
                  style={{ animationDelay: `${idx * 55}ms` }}
                  className="skill-enter min-w-0 w-full bg-[#13181B]/78 rounded-2xl p-5 sm:p-8 border border-white/10 shadow-[0_14px_34px_-22px_rgba(0,0,0,0.7)] flex flex-col justify-between"
                >
                  <div className="min-w-0">
                    <div className="font-mono text-[12px] text-[#D4AF7A] tabular-nums">
                      {area.number}
                    </div>
                    <h3 className="mt-2 font-serif italic text-[22px] sm:text-[25px] font-normal tracking-tight text-[#F5F4F0] break-words">
                      {area.title}
                    </h3>
                    <p className="mt-3 text-[14.5px] sm:text-[15px] leading-[1.68] text-[#B0B0B5] break-words">
                      {area.summary}
                    </p>
                  </div>

                  {/* Clean wrapping unboxed metadata list */}
                  <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[13px] sm:text-[13.5px] font-medium text-[#E6CCA4] min-w-0">
                    {area.items.map((item, idx) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-2 max-w-full break-words"
                      >
                        <span>{item}</span>
                        {idx < area.items.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="text-[#75757B] font-normal select-none"
                          >
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Section 3: My Projects */}
        <section
          id="projects"
          className="border-t border-white/10 bg-[#101417]/62 overflow-x-clip"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-10 py-16 sm:py-20 lg:py-24">
            <Reveal className="max-w-2xl">
              <p className="font-mono text-[12px] tracking-[0.06em] text-[#D4AF7A]">
                03. Selected Work
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-tight text-[#F5F4F0] leading-[1.15]">
                My{' '}
                <span className="font-serif italic font-normal text-[#E6CCA4]">
                  Projects
                </span>
              </h2>
              <p className="mt-4 text-[15px] sm:text-[15.5px] leading-[1.7] text-[#B0B0B5]">
                Live web applications and tools I&apos;ve built and published. More projects will be added here as they launch.
              </p>
            </Reveal>

            <Reveal
              delayMs={90}
              className={`mt-10 sm:mt-12 grid grid-cols-1 gap-5 sm:gap-6 ${
                PROJECTS.length > 1 ? 'md:grid-cols-2' : 'max-w-3xl'
              }`}
            >
              {PROJECTS.map((project, projectIdx) => (
                <article
                  key={project.id}
                  className={`group min-w-0 w-full bg-[#13181B]/82 rounded-2xl p-6 sm:p-8 border border-white/12 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.75)] flex flex-col justify-between transition-colors hover:border-[#D4AF7A]/35 ${
                    PROJECTS.length > 1 &&
                    PROJECTS.length % 2 === 1 &&
                    projectIdx === PROJECTS.length - 1
                      ? 'md:col-span-2'
                      : ''
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[12px] text-[#D4AF7A] tabular-nums">
                        {project.number}
                        <span aria-hidden="true" className="mx-2 text-[#75757B]">
                          ·
                        </span>
                        {project.category}
                      </span>
                      <span className="font-mono text-[11.5px] text-[#8A8A91] break-all">
                        {project.hostLabel}
                      </span>
                    </div>

                    <h3 className="mt-3 font-serif italic text-[24px] sm:text-[28px] font-normal tracking-tight text-[#F5F4F0] break-words">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#B8B8BE] break-words">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-medium text-[#E6CCA4] min-w-0">
                      {project.highlights.map((item, idx) => (
                        <span key={item} className="inline-flex items-center gap-2">
                          <span>{item}</span>
                          {idx < project.highlights.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="text-[#75757B] font-normal select-none"
                            >
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </div>

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-[13px] font-medium text-[#0B0B0C] bg-[#D4AF7A] hover:bg-[#E6CCA4] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6CCA4]"
                    >
                      Open Project
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </article>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Section 4: Education & Core Subjects */}
        <section
          id="education"
          className="border-t border-white/10 overflow-x-clip"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-10 py-16 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <Reveal className="lg:col-span-5 min-w-0">
              <p className="font-mono text-[12px] tracking-[0.06em] text-[#D4AF7A]">
                04. Academics
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-tight text-[#F5F4F0] leading-[1.15]">
                Education &amp;{' '}
                <span className="font-serif italic font-normal text-[#E6CCA4]">
                  Core Subjects
                </span>
              </h2>
              <div className="mt-6 pt-6 border-t border-white/10">
                <div className="font-display text-[19px] sm:text-[20px] font-semibold text-[#F5F4F0]">
                  {PROFILE.education.level}
                </div>
                <p className="mt-1.5 text-[14.5px] text-[#B0B0B5] tabular-nums">
                  {PROFILE.education.exam}
                  <span aria-hidden="true" className="mx-2 text-[#75757B]">
                    ·
                  </span>
                  {PROFILE.education.board}
                </p>
                <p className="mt-1 text-[14px] text-[#8A8A91]">
                  {PROFILE.education.location}
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-7 min-w-0">
              <ul className="divide-y divide-white/10 border-t border-b border-white/10">
                {CORE_SUBJECTS.map((subject) => (
                  <li
                    key={subject.code}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 items-baseline min-w-0"
                  >
                    <span className="sm:col-span-2 font-mono text-[12px] font-medium text-[#D4AF7A] tabular-nums">
                      {subject.code}
                    </span>
                    <div className="sm:col-span-10 min-w-0">
                      <h3 className="font-serif italic text-[18px] sm:text-[19px] text-[#F5F4F0] break-words">
                        {subject.name}
                      </h3>
                      <p className="mt-1 text-[14px] text-[#A6A6AB] leading-relaxed break-words">
                        {subject.note}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* Section 5: Social Links & Contact */}
        <section id="contact" className="border-t border-white/10 bg-[#101417]/62 overflow-x-clip">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-10 py-16 sm:py-20 lg:py-24">
            <Reveal className="max-w-2xl">
              <p className="font-mono text-[12px] tracking-[0.06em] text-[#D4AF7A]">
                05. Contact
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.85rem,3.4vw,2.85rem)] font-semibold tracking-tight text-[#F5F4F0] leading-[1.12] text-balance">
                Let&apos;s connect and build something{' '}
                <span className="font-serif italic font-normal text-[#D4AF7A]">
                  thoughtful.
                </span>
              </h2>
              <p className="mt-4 text-[15px] sm:text-[15.5px] leading-[1.7] text-[#B0B0B5]">
                Reach out for web or app projects, graphic design, visual editing,
                or cybersecurity discussions via email or social profiles below.
              </p>
            </Reveal>

            <Reveal delayMs={100} className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5">
              <a
                href={`mailto:${PROFILE.social.email}`}
                className="group min-w-0 bg-[#D4AF7A] text-[#0B0B0C] rounded-2xl p-6 sm:p-7 flex flex-col justify-between min-h-[156px] sm:min-h-[168px] transition-colors hover:bg-[#E6CCA4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6CCA4]"
              >
                <div className="flex items-center justify-between">
                  <Mail className="w-5 h-5 text-[#0B0B0C]" />
                  <ArrowUpRight className="w-4 h-4 text-[#0B0B0C] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div className="min-w-0">
                  <div className="text-[12.5px] font-medium text-[#2A2216]">Gmail</div>
                  <div className="mt-1 font-display text-[15.5px] sm:text-[16px] font-semibold break-all">
                    {PROFILE.social.email}
                  </div>
                </div>
              </a>

              <a
                href={PROFILE.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="group min-w-0 bg-[#13181B]/78 border border-white/12 rounded-2xl p-6 sm:p-7 flex flex-col justify-between min-h-[156px] sm:min-h-[168px] transition-colors hover:bg-[#192024]/88 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF7A]"
              >
                <div className="flex items-center justify-between">
                  <Facebook className="w-5 h-5 text-[#D4AF7A]" />
                  <ArrowUpRight className="w-4 h-4 text-[#8A8A91] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F4F0]" />
                </div>
                <div className="min-w-0">
                  <div className="text-[12.5px] text-[#8A8A91]">Facebook</div>
                  <div className="mt-1 font-display text-[15.5px] sm:text-[16px] font-semibold text-[#F5F4F0] break-all">
                    al.amin.ifran.2025
                  </div>
                </div>
              </a>

              <a
                href={PROFILE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group min-w-0 bg-[#13181B]/78 border border-white/12 rounded-2xl p-6 sm:p-7 flex flex-col justify-between min-h-[156px] sm:min-h-[168px] transition-colors hover:bg-[#192024]/88 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF7A]"
              >
                <div className="flex items-center justify-between">
                  <Instagram className="w-5 h-5 text-[#D4AF7A]" />
                  <ArrowUpRight className="w-4 h-4 text-[#8A8A91] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F4F0]" />
                </div>
                <div className="min-w-0">
                  <div className="text-[12.5px] text-[#8A8A91]">Instagram</div>
                  <div className="mt-1 font-display text-[15.5px] sm:text-[16px] font-semibold text-[#F5F4F0] break-all">
                    @al_amin_ifran
                  </div>
                </div>
              </a>

              <a
                href={PROFILE.social.threads}
                target="_blank"
                rel="noopener noreferrer"
                className="group min-w-0 bg-[#13181B]/78 border border-white/12 rounded-2xl p-6 sm:p-7 flex flex-col justify-between min-h-[156px] sm:min-h-[168px] transition-colors hover:bg-[#192024]/88 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF7A]"
              >
                <div className="flex items-center justify-between">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-5 h-5 text-[#D4AF7A]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M19.25 8.505c-1.577-5.867-7-5.5-7-5.5s-7.5-.5-7.5 8.995s7.5 9 7.5 9c3.5 0 6.5-2 6.5-5.5c0-3-2.5-4.5-6-4.5c-2.5 0-4 1.25-4 3s1.25 2.75 3.25 2.75c2.25 0 3.75-1.5 3.75-4.25c0-2.5-1.5-4-4-4c-1.75 0-3 .75-3.5 1.75" />
                  </svg>
                  <ArrowUpRight className="w-4 h-4 text-[#8A8A91] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F4F0]" />
                </div>
                <div className="min-w-0">
                  <div className="text-[12.5px] text-[#8A8A91]">Threads</div>
                  <div className="mt-1 font-display text-[15.5px] sm:text-[16px] font-semibold text-[#F5F4F0] break-all">
                    @al_amin_ifran
                  </div>
                </div>
              </a>

              <button
                type="button"
                onClick={() => setIsTelegramModalOpen(true)}
                className="group min-w-0 w-full text-left bg-[#13181B]/78 border border-white/12 rounded-2xl p-6 sm:p-7 flex flex-col justify-between min-h-[156px] sm:min-h-[168px] transition-colors cursor-pointer hover:bg-[#192024]/88 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF7A]"
              >
                <div className="flex items-center justify-between w-full">
                  <Send className="w-5 h-5 text-[#D4AF7A]" />
                  <ArrowUpRight className="w-4 h-4 text-[#8A8A91] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F4F0]" />
                </div>
                <div className="min-w-0">
                  <div className="text-[12.5px] text-[#8A8A91]">Telegram</div>
                  <div className="mt-1 font-display text-[15.5px] sm:text-[16px] font-semibold text-[#F5F4F0] break-all">
                    @al_amin_ifran
                  </div>
                </div>
              </button>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="relative z-10 border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#8A8A91]">
          <div>
            © 2026 {PROFILE.name}
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            {PROFILE.education.location}
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[#A6A6AB] hover:text-[#D4AF7A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Back to top
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </footer>

      {/* In-Page Email Action Modal (works reliably inside browsers & iframes) */}
      {isEmailModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="email-modal-title"
          onClick={() => setIsEmailModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-[#161B1E] border border-white/14 shadow-[0_28px_60px_-12px_rgba(0,0,0,0.85)] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="email-modal-title"
                  className="font-display text-[20px] font-semibold text-[#F5F4F0]"
                >
                  Send an Email
                </h2>
                <p className="mt-1 text-[13.5px] text-[#A6A6AB]">
                  Copy the address or compose directly in Gmail or your mail app.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsEmailModalOpen(false)}
                className="p-1.5 rounded-lg text-[#8A8A91] hover:text-[#F5F4F0] hover:bg-white/[0.08] transition-colors cursor-pointer"
                aria-label="Close email dialog"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 rounded-xl bg-[#0D1012] border border-white/10 px-4 py-3">
              <span className="font-mono text-[13.5px] text-[#F5F4F0] break-all">
                {PROFILE.social.email}
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium text-[#0B0B0C] bg-[#D4AF7A] hover:bg-[#E6CCA4] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.social.email)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-[13px] font-medium text-[#0B0B0C] bg-[#D4AF7A] hover:bg-[#E6CCA4] rounded-lg transition-colors whitespace-nowrap"
              >
                Open in Gmail
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={`mailto:${PROFILE.social.email}`}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-[13px] font-medium text-[#F5F4F0] bg-white/[0.06] hover:bg-white/[0.12] border border-white/12 rounded-lg transition-colors whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5 text-[#D4AF7A]" />
                Mail App
              </a>
            </div>
          </div>
        </div>
      )}

      {/* In-Page Telegram Action Modal (supports tg:// deep link, t.me web link, and copy) */}
      {isTelegramModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="telegram-modal-title"
          onClick={() => setIsTelegramModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-[#161B1E] border border-white/14 shadow-[0_28px_60px_-12px_rgba(0,0,0,0.85)] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="telegram-modal-title"
                  className="font-display text-[20px] font-semibold text-[#F5F4F0]"
                >
                  Open Telegram
                </h2>
                <p className="mt-1 text-[13.5px] text-[#A6A6AB]">
                  Launch the Telegram app directly, open t.me in a new tab, or copy the username.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsTelegramModalOpen(false)}
                className="p-1.5 rounded-lg text-[#8A8A91] hover:text-[#F5F4F0] hover:bg-white/[0.08] transition-colors cursor-pointer"
                aria-label="Close telegram dialog"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 rounded-xl bg-[#0D1012] border border-white/10 px-4 py-3">
              <span className="font-mono text-[13.5px] text-[#F5F4F0] break-all">
                @al_amin_ifran
              </span>
              <button
                type="button"
                onClick={handleCopyTelegram}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium text-[#0B0B0C] bg-[#D4AF7A] hover:bg-[#E6CCA4] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copiedTelegram ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href="tg://resolve?domain=al_amin_ifran"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-[13px] font-medium text-[#0B0B0C] bg-[#D4AF7A] hover:bg-[#E6CCA4] rounded-lg transition-colors whitespace-nowrap"
              >
                <Send className="w-3.5 h-3.5" />
                Telegram App
              </a>
              <a
                href={PROFILE.social.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-[13px] font-medium text-[#F5F4F0] bg-white/[0.06] hover:bg-white/[0.12] border border-white/12 rounded-lg transition-colors whitespace-nowrap"
              >
                Open t.me
                <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF7A]" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
