import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { PROJECTS_LIST, SKILL_DOORS, type SkillDoor } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface SkillDoorsSectionProps {
  onSelectProjectFromDoor: (projectId: string) => void;
}

export function SkillDoorsSection({ onSelectProjectFromDoor }: SkillDoorsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [enteringDoor, setEnteringDoor] = useState<SkillDoor | null>(null);
  const [activeDoor, setActiveDoor] = useState<SkillDoor | null>(null);
  const [mobileIndex, setMobileIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  });
  const galleryScale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const galleryY = useTransform(scrollYProgress, [0, 1], [32, 0]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.doors-heading-reveal',
        { y: 34, opacity: 0, clipPath: 'inset(0 0 28% 0)' },
        {
          y: 0,
          opacity: 1,
          clipPath: 'inset(0 0 0% 0)',
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.door-slot-reveal',
        { y: 56, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.doors-gallery-row',
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDoor(null);
        setEnteringDoor(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleEnterDoor = (door: SkillDoor) => {
    if (enteringDoor) return;
    setEnteringDoor(door);
    setTimeout(() => {
      setActiveDoor(door);
    }, 520);
  };

  const handleCloseStudio = () => {
    setActiveDoor(null);
    setTimeout(() => {
      setEnteringDoor(null);
    }, 260);
  };

  const hoveredDoor = hoveredIdx !== null ? SKILL_DOORS[hoveredIdx] : null;
  // Place floating text cleanly on the quiet opposite side so the hovered door is never covered
  const textOnRight = hoveredIdx !== null && hoveredIdx < 2;

  return (
    <section
      id="skills"
      ref={sectionRef}
      aria-label="Skills and Interactive Doors"
      className="relative overflow-hidden border-t border-[var(--line)] bg-[var(--bg)] pt-20 pb-0 md:pt-24"
    >
      <div className="mx-auto max-w-[88rem] px-5 md:px-10 lg:px-14">
        {/* Clean Giant Reference-Style Headline (No extra clutter above/below) */}
        <div className="doors-heading-reveal mb-10 text-center md:mb-14">
          <h2 className="mx-auto max-w-5xl text-[clamp(2.2rem,5.2vw,4.6rem)] leading-[1.03] font-bold tracking-[-0.04em] text-[var(--fg)]">
            My work, one door per skill.
          </h2>
        </div>

        {/* Mobile Carousel Dots + Arrows */}
        <div className="mb-6 flex items-center justify-center gap-4 md:hidden">
          <button
            type="button"
            aria-label="Previous skill door"
            onClick={() =>
              setMobileIndex((i) => (i - 1 + SKILL_DOORS.length) % SKILL_DOORS.length)
            }
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--line)] bg-[var(--chip-bg)] text-[var(--fg)]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-2">
            {SKILL_DOORS.map((d, idx) => (
              <button
                key={d.id}
                type="button"
                aria-label={`Select ${d.title}`}
                onClick={() => setMobileIndex(idx)}
                className={`h-2 cursor-pointer rounded-full transition-all ${
                  idx === mobileIndex ? 'w-6 bg-[var(--fg)]' : 'w-2 bg-[var(--subtle)]'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Next skill door"
            onClick={() => setMobileIndex((i) => (i + 1) % SKILL_DOORS.length)}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--line)] bg-[var(--chip-bg)] text-[var(--fg)]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Desktop 5-Door Architectural Wall */}
      <motion.div
        style={{ scale: galleryScale, y: galleryY }}
        className="doors-gallery-row relative mx-auto max-w-[88rem] px-5 md:px-10 lg:px-14"
      >
        <div className="hidden grid-cols-5 items-end gap-4 pt-2 md:grid lg:gap-6">
          {SKILL_DOORS.map((door, idx) => {
            const isEntering = enteringDoor?.id === door.id;
            const someoneEntering = enteringDoor !== null;
            const isHovered = hoveredIdx === idx;
            const isDimmed =
              (someoneEntering && !isEntering) ||
              (hoveredIdx !== null && hoveredIdx !== idx && !someoneEntering);

            return (
              <motion.div
                key={door.id}
                animate={{
                  opacity: someoneEntering ? (isEntering ? 1 : 0) : isDimmed ? 0.14 : 1,
                  scale: isEntering ? 1.45 : 1,
                  y: isEntering ? -24 : 0,
                  zIndex: isEntering ? 40 : isHovered ? 20 : 1,
                }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="door-slot-reveal relative"
              >
                <ArchDoor
                  door={door}
                  doorState={isEntering ? 'entering' : isHovered ? 'ajar' : 'closed'}
                  onMouseEnter={() => !someoneEntering && setHoveredIdx(idx)}
                  onMouseLeave={() => !someoneEntering && setHoveredIdx(null)}
                  onClick={() => handleEnterDoor(door)}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Mobile Single Door View */}
        <div className="mx-auto max-w-[270px] pt-2 md:hidden">
          <ArchDoor
            door={SKILL_DOORS[mobileIndex]}
            doorState={
              enteringDoor?.id === SKILL_DOORS[mobileIndex].id ? 'entering' : 'ajar'
            }
            onClick={() => handleEnterDoor(SKILL_DOORS[mobileIndex])}
          />
        </div>

        {/* Clean Box-Free Floating Door Text Overlay (1-to-1 with step_14_shot_2 & step_41_shot_2) */}
        <AnimatePresence mode="wait">
          {!enteringDoor && hoveredDoor && (
            <motion.div
              key={hoveredDoor.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className={`pointer-events-none absolute top-[46%] z-30 hidden w-[36%] max-w-md -translate-y-1/2 md:block ${
                textOnRight ? 'left-[48%] lg:left-[46%]' : 'left-[8%] lg:left-[10%]'
              }`}
            >
              <h3 className="text-[2rem] leading-[1.08] font-bold tracking-[-0.03em] text-[var(--fg)] lg:text-[2.5rem]">
                {hoveredDoor.title}
              </h3>
              <p className="mt-1.5 text-[11px] font-medium tracking-[0.2em] uppercase text-[var(--muted)]">
                {hoveredDoor.tagline}
              </p>
              <ul className="mt-5 space-y-2.5">
                {hoveredDoor.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-[13px] font-medium text-[var(--fg)]/92 lg:text-[14px]"
                  >
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--muted)]/30 text-[var(--fg)]">
                      <Check className="h-2.5 w-2.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Architectural Baseboard Molding */}
      <div
        className="relative z-10 h-5 w-full border-t border-[var(--line)]"
        style={{ backgroundColor: 'var(--baseboard)' }}
      />

      {/* Mobile clean text below active door */}
      <div className="mx-auto max-w-md px-5 py-7 text-left md:hidden">
        <h3 className="text-2xl font-bold tracking-tight text-[var(--fg)]">
          {SKILL_DOORS[mobileIndex].title}
        </h3>
        <p className="mt-1 text-[10px] font-medium tracking-[0.18em] uppercase text-[var(--muted)]">
          {SKILL_DOORS[mobileIndex].tagline}
        </p>
        <ul className="mt-4 space-y-2">
          {SKILL_DOORS[mobileIndex].highlights.slice(0, 3).map((item) => (
            <li
              key={item}
              className="flex items-center gap-2.5 text-xs font-medium text-[var(--fg)]/90"
            >
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--muted)]/30 text-[var(--fg)]">
                <Check className="h-2.5 w-2.5" />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => handleEnterDoor(SKILL_DOORS[mobileIndex])}
          className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--btn-bg)] px-5 py-2.5 text-xs font-semibold text-[var(--btn-fg)]"
        >
          <span>Enter {SKILL_DOORS[mobileIndex].title}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Walk-Through Portal Curtain Flash during Door Open */}
      <AnimatePresence>
        {enteringDoor && !activeDoor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.96 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed inset-0 z-[78] bg-[#141212]"
          />
        )}
      </AnimatePresence>

      {/* Clean Minimal Discipline Studio View (matching step_47_shot_1 & step_52_shot_3) */}
      <AnimatePresence>
        {activeDoor && (
          <motion.div
            initial={{ opacity: 0, scale: 0.93 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeDoor.title} studio`}
            className="fixed inset-0 z-[80] overflow-y-auto bg-[#121010] p-3 text-[#E8E4E0] sm:p-5"
          >
            <div className="mx-auto min-h-full max-w-[88rem] rounded-[2rem] border border-white/10 bg-[#1A1818] px-6 pt-10 pb-28 shadow-2xl sm:px-10 md:px-14 md:pt-16">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06, duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#988B8B]">
                  {activeDoor.tagline}
                </span>

                <h3 className="mt-2.5 text-[clamp(2.5rem,6.5vw,5.25rem)] leading-[0.98] font-bold tracking-[-0.04em] text-[#E8E4E0]">
                  {activeDoor.title}
                </h3>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#B5A8A8] sm:text-base">
                  {activeDoor.summary}
                </p>
              </motion.div>

              {/* Capabilities & Tools */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.14, duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                className="mt-10 grid gap-6 md:grid-cols-2"
              >
                <div className="rounded-[2rem] border border-white/10 bg-[#221F1F] p-6 sm:p-8">
                  <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#988B8B]">
                    What happens behind this door
                  </p>
                  <ul className="mt-5 space-y-3.5">
                    {activeDoor.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-3 text-sm text-[#E8E4E0]/90"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E8E4E0] text-[#1A1818]">
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col justify-between gap-6 rounded-[2rem] border border-white/10 bg-[#221F1F] p-6 sm:p-8">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#988B8B]">
                      Tools &amp; Technologies
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2.5">
                      {activeDoor.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-[#E8E4E0]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Related Projects inside Studio Room */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22, duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                className="mt-10 border-t border-white/10 pt-8"
              >
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#988B8B]">
                  Related Builds
                </p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {PROJECTS_LIST.filter(
                    (p) =>
                      p.category === activeDoor.title ||
                      (activeDoor.id === 'technology-innovation' &&
                        p.category === 'Creative Projects')
                  ).map((proj) => (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => {
                        handleCloseStudio();
                        onSelectProjectFromDoor(proj.id);
                      }}
                      className="group flex cursor-pointer items-center justify-between rounded-[2rem] border border-white/10 bg-[#221F1F] p-6 text-left transition hover:border-white/30"
                    >
                      <div>
                        <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#988B8B]">
                          {proj.category}
                        </p>
                        <p className="mt-1 text-lg font-bold text-[#E8E4E0]">
                          {proj.title}
                        </p>
                        <p className="mt-1 text-xs text-[#B5A8A8]">{proj.subtitle}</p>
                      </div>
                      <ArrowRight className="h-5 w-5 shrink-0 text-[#988B8B] transition-transform group-hover:translate-x-1 group-hover:text-[#E8E4E0]" />
                    </button>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Floating Bottom-Left "← Back to the doors" pill */}
            <button
              type="button"
              onClick={handleCloseStudio}
              className="fixed bottom-6 left-6 z-[95] inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-[#221F1F]/95 px-5 py-2.5 text-xs font-semibold text-[#E8E4E0] shadow-xl backdrop-blur-md transition hover:scale-105 hover:bg-[#2F2A2A]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to the doors</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

interface ArchDoorProps {
  door: SkillDoor;
  doorState: 'closed' | 'ajar' | 'entering';
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  onClick: () => void;
}

function ArchDoor({ door, doorState, onMouseEnter, onMouseLeave, onClick }: ArchDoorProps) {
  const rotateY =
    doorState === 'entering' ? -86 : doorState === 'ajar' ? -24 : 0;

  const isLit = doorState !== 'closed';

  return (
    <button
      type="button"
      aria-label={`Open the ${door.title} door`}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
      className="group relative mx-auto block w-full cursor-pointer focus:outline-none"
    >
      {/* Outer Architectural Arch Frame */}
      <div
        className="relative mx-auto aspect-[1/2.1] w-full overflow-hidden rounded-t-full p-2.5 pb-0 shadow-[0_10px_26px_var(--door-frame-shadow)]"
        style={{
          backgroundColor: 'var(--door-frame)',
          perspective: '1300px',
        }}
      >
        {/* Dark Doorway Interior + Glowing Portal Spill */}
        <div
          className="relative h-full w-full overflow-hidden rounded-t-full bg-[#110F0F]"
          style={{ perspective: '1300px' }}
        >
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            style={{
              opacity: doorState === 'entering' ? 1 : isLit ? 0.9 : 0,
              background:
                doorState === 'entering'
                  ? `radial-gradient(circle at 60% 50%, ${door.accentGlow} 0%, #141212 80%)`
                  : `radial-gradient(circle at 85% 50%, ${door.accentGlow}, transparent 75%)`,
            }}
          />
          {/* Warm floor threshold light spill when door swings ajar */}
          <div
            className="pointer-events-none absolute right-0 bottom-0 left-0 h-8 transition-opacity duration-300"
            style={{
              opacity: isLit ? 0.95 : 0,
              background:
                'linear-gradient(to top, rgba(246, 232, 208, 0.42) 0%, transparent 100%)',
            }}
          />

          {/* 3D Swinging Fluted Door Leaf */}
          <motion.div
            animate={{ rotateY }}
            transition={{
              type: 'spring',
              stiffness: doorState === 'entering' ? 120 : 190,
              damping: doorState === 'entering' ? 18 : 22,
            }}
            style={{
              transformOrigin: 'left center',
              backgroundColor: door.color,
            }}
            className="door-fluting relative flex h-full w-full flex-col items-center justify-center rounded-t-full border-r border-white/15 shadow-[inset_0_0_24px_rgba(0,0,0,0.45)]"
          >
            {/* Inner subtle arched molding ring */}
            <div className="pointer-events-none absolute inset-2.5 bottom-0 rounded-t-full border border-white/10" />

            {/* Brushed Brass Plaque */}
            <div className="brass-plaque relative z-10 -mt-14 w-[76%] rounded-[3px] px-2 py-2.5 text-center">
              <span className="block text-[9px] leading-tight font-bold tracking-[0.14em] uppercase text-[#1A1818] lg:text-[10px]">
                {door.plaqueLabel}
              </span>
            </div>

            {/* Click to enter pill (matches reference theme inversion!) */}
            <motion.div
              animate={{
                opacity: doorState === 'ajar' ? 1 : 0,
                y: doorState === 'ajar' ? 0 : 8,
              }}
              transition={{ duration: 0.2 }}
              className="mt-5 rounded-full bg-[var(--btn-bg)] px-3.5 py-1.5 text-[10px] font-semibold text-[var(--btn-fg)] shadow-md"
            >
              Click to enter
            </motion.div>

            {/* Brass Lever Handle + Keyhole */}
            <div className="absolute top-[58%] right-[12%] flex flex-col items-end gap-2">
              <div className="flex items-center">
                <div className="h-2.5 w-8 rounded-full bg-gradient-to-b from-[#f0d998] via-[#c79f49] to-[#7d5e1e] shadow-md" />
                <div className="-ml-1.5 h-4 w-4 rounded-full bg-gradient-to-br from-[#f2dc9b] to-[#9b762e] shadow" />
              </div>
              <div className="mr-0.5 flex h-5 w-3 items-center justify-center rounded-full bg-gradient-to-b from-[#ecd28b] to-[#967229] shadow">
                <div className="h-2.5 w-1 rounded-full bg-[#1A1818]" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </button>
  );
}
