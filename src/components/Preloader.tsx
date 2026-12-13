import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_OWNER, SKILL_DOORS } from '../data/portfolioData';

interface PreloaderProps {
  onStartExit: () => void;
}

const CAPSULES = [
  {
    label: PORTFOLIO_OWNER.fullName,
    bg: 'linear-gradient(180deg, rgba(44,39,39,0.92) 0%, rgba(24,21,21,0.96) 100%)',
  },
  {
    label: SKILL_DOORS[0].title,
    bg: 'linear-gradient(180deg, rgba(41,63,102,0.92) 0%, rgba(23,36,59,0.96) 100%)',
  },
  {
    label: SKILL_DOORS[1].title,
    bg: 'linear-gradient(180deg, rgba(92,58,86,0.92) 0%, rgba(58,35,54,0.96) 100%)',
  },
  {
    label: SKILL_DOORS[2].title,
    bg: 'linear-gradient(180deg, rgba(116,132,110,0.92) 0%, rgba(76,89,71,0.96) 100%)',
  },
  {
    label: SKILL_DOORS[3].title,
    bg: 'linear-gradient(180deg, rgba(166,92,52,0.92) 0%, rgba(111,57,29,0.96) 100%)',
  },
];

export function Preloader({ onStartExit }: PreloaderProps) {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(false);
      onStartExit();
      return;
    }

    let frameId = 0;
    let holdTimeout = 0;
    const start = performance.now();
    // Reference-accurate ~1.95s smooth counter roll so capsules & counter breathe naturally
    const duration = 1950;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      // Smooth ease-out curve matching reference counter pacing
      const eased = 1 - Math.pow(1 - progress, 2.2);
      setCount(Math.round(eased * 100));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        // Brief poised pause at 100 before curtain lifts simultaneously with hero reveal
        holdTimeout = window.setTimeout(() => {
          setVisible(false);
          onStartExit();
        }, 220);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frameId);
      window.clearTimeout(holdTimeout);
    };
  }, [onStartExit]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[120] flex flex-col justify-between overflow-hidden bg-[#14110F] px-6 py-7 text-[#E8E4E0] sm:px-10 md:px-14"
          aria-hidden="true"
        >
          {/* Ambient warm glow matching reference preloader */}
          <div
            className="pointer-events-none absolute -bottom-32 -left-20 h-[440px] w-[440px] rounded-full opacity-55 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(166, 92, 52, 0.45) 0%, transparent 72%)',
            }}
          />

          {/* Top-left brand text */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex items-center gap-2 text-sm font-semibold tracking-tight sm:text-base"
          >
            <span className="text-[#E8E4E0]">{PORTFOLIO_OWNER.fullName}</span>
            <span className="text-[#857878]">· Portfolio</span>
          </motion.div>

          {/* Center Stacked Glossy Stadium Capsules (1-to-1 with step_2_media_0) */}
          <div className="relative z-10 mx-auto my-auto flex w-full max-w-[26rem] flex-col items-center">
            {CAPSULES.map((cap, idx) => {
              const threshold = idx * 16;
              const revealed = count >= threshold;
              return (
                <motion.div
                  key={cap.label}
                  initial={{ opacity: 0, y: 32, scale: 0.94 }}
                  animate={
                    revealed
                      ? { opacity: 1, y: 0, scale: 1 }
                      : { opacity: 0.08, y: 20, scale: 0.96 }
                  }
                  transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    background: cap.bg,
                    marginTop: idx === 0 ? 0 : '-2rem',
                    zIndex: idx + 1,
                    boxShadow:
                      '0 -10px 28px rgba(0,0,0,0.48), inset 0 1px 0 rgba(255,255,255,0.16)',
                  }}
                  className="flex h-[5.4rem] w-full items-start rounded-full border border-white/10 px-9 pt-4 backdrop-blur-md sm:h-[6.4rem] sm:px-12 sm:pt-5"
                >
                  <span className="text-sm font-semibold tracking-tight text-[#E8E4E0]/92 sm:text-base">
                    {cap.label}
                  </span>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Bar: Huge 000->100 Counter + Hairline Progress */}
          <div className="relative z-10 flex items-end justify-between gap-6">
            <div>
              <p className="mb-1 text-[10px] font-semibold tracking-[0.24em] uppercase text-[#B5A8A8] sm:text-xs">
                OPENING UP THE WORK
              </p>
              <div className="text-[clamp(3.2rem,8vw,5.75rem)] leading-[0.88] font-bold tracking-[-0.04em] tabular-nums text-[#E8E4E0]">
                {String(count).padStart(3, '0')}
              </div>
            </div>

            <div className="mb-3 h-[2px] w-32 overflow-hidden rounded-full bg-white/15 sm:w-56">
              <div
                className="h-full bg-[#E8D2A0] transition-all duration-75"
                style={{ width: `${count}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
