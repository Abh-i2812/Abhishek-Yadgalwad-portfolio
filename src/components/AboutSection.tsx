import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { ABOUT_DETAILS, PORTFOLIO_OWNER } from '../data/portfolioData';
import { InteractivePortrait } from './InteractivePortrait';

interface AboutSectionProps {
  onOpenAbilityCard: () => void;
}

export function AboutSection({ onOpenAbilityCard }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-label="About Me"
      className="relative border-t border-[var(--line)] bg-[var(--bg)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[88rem] px-5 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Frame — Preserving User's Actual Face & Natural Lighting */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-[420px] overflow-hidden rounded-[2rem] border border-[var(--line)] bg-gradient-to-b from-[var(--surface)] to-[var(--panel)] p-4 pb-0 shadow-lg">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[1.5rem]">
                <InteractivePortrait
                  src={PORTFOLIO_OWNER.aboutPortraitSrc}
                  alt={PORTFOLIO_OWNER.portraitAlt}
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover object-top"
                />
              </div>
              <div className="flex items-center justify-between border-t border-[var(--line)] py-3.5 text-xs">
                <span className="font-semibold text-[var(--fg)]">
                  {PORTFOLIO_OWNER.fullName}
                </span>
                <button
                  type="button"
                  onClick={onOpenAbilityCard}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--btn-bg)] px-3 py-1 text-[11px] font-semibold text-[var(--btn-fg)] transition hover:opacity-90"
                >
                  <Sparkles className="h-3 w-3" />
                  Ability Card
                </button>
              </div>
            </div>
          </motion.div>

          {/* Editorial Bio & Editable Structured Cards */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-medium text-[var(--muted)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--muted)]" />
              <span>About Me</span>
            </div>

            <h2 className="text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.06] font-bold tracking-[-0.035em] text-[var(--fg)]">
              {PORTFOLIO_OWNER.fullName}
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--fg)]/85 sm:text-lg">
              {PORTFOLIO_OWNER.aboutIntro}
            </p>

            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ABOUT_DETAILS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[1.25rem] border border-[var(--line)] bg-[var(--panel)] p-5 transition-colors hover:border-[var(--fg)]/30"
                >
                  <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[var(--muted)]">
                    {item.label}
                  </span>
                  <h3 className="mt-1.5 text-base font-bold text-[var(--fg)]">
                    {item.value}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
