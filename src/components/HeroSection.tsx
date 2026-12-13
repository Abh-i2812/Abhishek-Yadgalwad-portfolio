import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, ArrowDown, Sparkles } from 'lucide-react';
import { PORTFOLIO_OWNER } from '../data/portfolioData';
import { FlipbookRole } from './FlipbookRole';
import { InteractivePortrait } from './InteractivePortrait';

interface HeroSectionProps {
  ready?: boolean;
  onOpenAbilityCard: () => void;
}

export function HeroSection({ ready = true, onOpenAbilityCard }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!ready || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    const ctx = gsap.context(() => {
      // Staggered editorial text & flipbook entrance synced with preloader curtain lift
      gsap.fromTo(
        '.hero-stagger',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.82,
          delay: 0.1,
          stagger: 0.065,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );

      // Starting Person / Character entrance rising smoothly into fixed position
      gsap.fromTo(
        '.hero-portrait-wrap',
        { y: 52, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          delay: 0.12,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );

      // Floating "My ability card" badge pops cleanly onto portrait right as person settles
      gsap.fromTo(
        '.hero-ability-pill',
        { y: 12, opacity: 0, scale: 0.86 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.5,
          delay: 0.54,
          ease: 'back.out(1.6)',
          clearProps: 'transform',
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, [ready]);

  const scrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      aria-label="Introduction"
      className="hero-canvas relative flex min-h-screen flex-col justify-between overflow-hidden pt-24 md:pt-28"
    >
      <div className="mx-auto grid w-full max-w-[88rem] flex-1 grid-cols-1 items-center gap-10 px-5 md:px-10 lg:grid-cols-12 lg:gap-8 lg:px-14">
        {/* Left Editorial Column */}
        <div className="z-10 flex flex-col items-start lg:col-span-7">
          {/* Status Micro-Tag */}
          <div className="hero-stagger mb-5 inline-flex items-center gap-2 text-xs font-medium tracking-[0.02em] text-[var(--muted)] opacity-0 sm:text-[13px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--muted)]" />
            <span>{PORTFOLIO_OWNER.roleBadge}</span>
          </div>

          {/* Prominent Name Display + Greeting */}
          <p className="hero-stagger mb-1.5 text-xs font-semibold tracking-[0.2em] uppercase text-[var(--muted)] opacity-0 sm:text-[13px]">
            {PORTFOLIO_OWNER.fullName}
          </p>

          <h1 className="hero-stagger text-[clamp(2.65rem,5.8vw,5.1rem)] leading-[0.98] font-bold tracking-[-0.04em] text-[var(--fg)] opacity-0">
            Hi, I&apos;m {PORTFOLIO_OWNER.firstName}.
            <span className="mt-1 block text-[clamp(2.2rem,4.7vw,4.15rem)] font-bold text-[var(--muted)]">
              I am a
            </span>
          </h1>

          {/* Signature 3D Spiral Flipbook Card */}
          <div className="hero-stagger mt-3 mb-6 opacity-0">
            <FlipbookRole />
          </div>

          {/* Requested Intro Statement */}
          <p className="hero-stagger mb-7 max-w-xl text-sm leading-relaxed text-[var(--fg)]/80 opacity-0 sm:text-[15px]">
            {PORTFOLIO_OWNER.heroIntro}
          </p>

          {/* Signature Pill CTAs */}
          <div className="hero-stagger flex flex-wrap items-center gap-3.5 opacity-0">
            <button
              type="button"
              onClick={() => scrollTo('#projects')}
              className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[var(--btn-bg)] py-2 pr-2 pl-5 text-sm font-semibold text-[var(--btn-fg)] shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:scale-[1.02]"
            >
              <span>Explore My Work</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--btn-badge-bg)] text-[var(--btn-badge-fg)] transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => scrollTo('#about')}
              className="inline-flex cursor-pointer items-center rounded-full border border-[var(--chip-line)] bg-[var(--chip-bg)] px-6 py-3 text-sm font-medium text-[var(--fg)] transition hover:bg-[var(--chip-bg-h)]"
            >
              About Me
            </button>
          </div>
        </div>

        {/* Right Suit Portrait Column — Fixed in place with Color -> B&W cursor effect */}
        <div className="hero-portrait-wrap relative flex flex-col items-center justify-end self-end opacity-0 lg:col-span-5">
          <div className="relative mx-auto w-full max-w-[390px] sm:max-w-[440px] lg:max-w-[490px]">
            <InteractivePortrait
              src={PORTFOLIO_OWNER.portraitSrc}
              alt={PORTFOLIO_OWNER.portraitAlt}
              imgClassName="mx-auto h-auto max-h-[62vh] w-full object-contain object-bottom lg:max-h-[78vh]"
              shadowClassName="drop-shadow-[0_24px_40px_rgba(0,0,0,0.18)]"
            />
            {/* Soft bottom fade to integrate portrait smoothly into hero floor */}
            <div
              className="pointer-events-none absolute right-0 bottom-0 left-0 z-30 h-20"
              style={{
                background: 'linear-gradient(to top, var(--hero-to) 0%, transparent 100%)',
              }}
            />

            {/* Floating "My ability card" pill matching reference */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenAbilityCard();
              }}
              className="hero-ability-pill absolute bottom-14 left-1/2 z-40 inline-flex -translate-x-1/2 cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-[#1A1818]/90 px-4 py-2 text-xs font-medium text-[#E8E4E0] opacity-0 shadow-lg backdrop-blur-md transition duration-200 hover:scale-105 hover:bg-[#1A1818] md:left-[26%] md:translate-x-0"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#ebd596]" />
              <span>My ability card</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Hero Metadata Strip */}
      <div className="relative z-20 border-t border-[var(--line)] bg-[var(--bg)]/45 backdrop-blur-xs">
        <div className="mx-auto flex max-w-[88rem] flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-[10px] font-medium tracking-[0.14em] uppercase text-[var(--muted)] md:px-10 lg:px-14">
          <span>{PORTFOLIO_OWNER.roleBadge}</span>
          <span className="hidden sm:inline">{PORTFOLIO_OWNER.locationNote}</span>
          <button
            type="button"
            onClick={() => scrollTo('#skills')}
            className="inline-flex cursor-pointer items-center gap-1.5 text-[var(--fg)]/80 transition hover:text-[var(--fg)]"
          >
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown className="h-3 w-3 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
}
