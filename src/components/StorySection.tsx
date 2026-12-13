import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { History } from 'lucide-react';
import { STORY_MILESTONES } from '../data/portfolioData';

export function StorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start center', 'end center'],
  });
  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-index'));
            if (!Number.isNaN(idx)) setActiveIdx(idx);
          }
        });
      },
      { rootMargin: '-38% 0px -45% 0px', threshold: 0.05 }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const current = STORY_MILESTONES[activeIdx] ?? STORY_MILESTONES[0];
  const progressPct = ((activeIdx + 1) / STORY_MILESTONES.length) * 100;

  const jumpTo = (idx: number) => {
    setActiveIdx(idx);
    itemRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      id="story"
      ref={sectionRef}
      aria-label="My story timeline"
      className="story-texture relative border-t border-[var(--line)] bg-[var(--bg)] py-20 md:py-28"
    >
      {/* Subtle ambient washes matching the reference timeline */}
      <div
        className="pointer-events-none absolute top-0 left-0 h-96 w-96 opacity-65 blur-3xl transition-colors duration-700"
        style={{ background: `radial-gradient(circle, ${current.tint} 0%, transparent 70%)` }}
      />
      <div
        className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 opacity-50 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(162, 187, 232, 0.22) 0%, transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-[88rem] px-5 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-0">
          {/* Sticky Left Column */}
          <div className="lg:col-span-5 lg:pr-12">
            <div className="lg:sticky lg:top-28">
              <div className="mb-3 inline-flex items-center gap-2 text-xs font-medium text-[var(--muted)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--muted)]" />
                <span>My story</span>
              </div>

              <h2 className="text-[clamp(2.1rem,4vw,3.35rem)] leading-[1.06] font-bold tracking-[-0.035em] text-[var(--fg)]">
                Let&apos;s go back in time.
              </h2>

              {/* Giant Active Chapter Indicator with 3D Flip Transition */}
              <div className="mt-6 overflow-hidden" style={{ perspective: '600px' }}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.indexLabel}
                    initial={{ opacity: 0, y: 18, rotateX: -24 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    exit={{ opacity: 0, y: -18, rotateX: 24 }}
                    transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                    className="text-[clamp(3.6rem,7.2vw,6.2rem)] leading-none font-bold tracking-[-0.05em] text-[var(--fg)]"
                  >
                    {current.indexLabel}
                  </motion.div>
                </AnimatePresence>
              </div>

              <p className="mt-3 text-xs font-semibold tracking-[0.16em] uppercase text-[var(--muted)]">
                {current.eraLabel}
              </p>

              {/* Progress Counter Bar (01 / 05) */}
              <div className="mt-5 flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold tabular-nums text-[var(--fg)]">
                  <History className="h-3.5 w-3.5 text-[var(--muted)]" />
                  {String(activeIdx + 1).padStart(2, '0')}{' '}
                  <span className="text-[var(--muted)]">
                    / {String(STORY_MILESTONES.length).padStart(2, '0')}
                  </span>
                </span>
                <div className="h-[2px] w-32 overflow-hidden rounded-full bg-[var(--line)]">
                  <div
                    className="h-full bg-[var(--fg)] transition-all duration-500"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              {/* Quick Category Pills */}
              <div className="mt-7 flex flex-wrap gap-2">
                {STORY_MILESTONES.map((m, idx) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => jumpTo(idx)}
                    className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                      idx === activeIdx
                        ? 'border-[var(--fg)] bg-[var(--fg)] text-[var(--bg)]'
                        : 'border-[var(--chip-line)] bg-[var(--chip-bg)] text-[var(--muted)] hover:text-[var(--fg)]'
                    }`}
                  >
                    {m.category}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Center Vertical Spine + Scroll-Drawn Progress Line + Right Scrolling Timeline List */}
          <div className="relative lg:col-span-7 lg:pl-14">
            {/* Static subtle spine + live scroll-drawn dark spine */}
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-0 hidden w-[1px] bg-[var(--line)] lg:block"
            />
            <motion.div
              aria-hidden="true"
              style={{ scaleY: spineScaleY, transformOrigin: 'top' }}
              className="absolute top-0 bottom-0 left-0 hidden w-[1.5px] bg-[var(--fg)] lg:block"
            />

            <ul className="space-y-16 md:space-y-24">
              {STORY_MILESTONES.map((milestone, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <motion.li
                    key={milestone.id}
                    data-index={idx}
                    ref={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className={`relative transition-all duration-500 ${
                      isActive ? 'opacity-100' : 'opacity-45 hover:opacity-80'
                    }`}
                  >
                    {/* Gliding Spine Node Dot on Desktop */}
                    {isActive && (
                      <motion.span
                        layoutId="story-spine-active-dot"
                        transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                        aria-hidden="true"
                        className="absolute top-2 -left-[63px] hidden h-4 w-4 items-center justify-center rounded-full border border-[var(--fg)]/35 bg-[var(--bg)] shadow-sm lg:flex"
                      >
                        <span className="h-2 w-2 rounded-full bg-[var(--fg)]" />
                      </motion.span>
                    )}

                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--muted)]">
                        {milestone.eraLabel}
                      </span>
                      {milestone.isPlaceholder && (
                        <span className="rounded-full border border-[var(--chip-line)] bg-[var(--chip-bg)] px-2.5 py-0.5 text-[10px] font-medium text-[var(--muted)]">
                          Editable placeholder
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2 text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-3xl">
                      {milestone.headline}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[var(--muted)] sm:text-base">
                      {milestone.subtitle}
                    </p>

                    <ul className="mt-4 space-y-2.5">
                      {milestone.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--fg)]/80"
                        >
                          <span className="mt-2 h-[1px] w-3 shrink-0 bg-[var(--muted)]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
