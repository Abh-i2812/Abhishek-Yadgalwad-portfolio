import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FLIPBOOK_ROLES } from '../data/portfolioData';

export function FlipbookRole() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % FLIPBOOK_ROLES.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  const currentRole = FLIPBOOK_ROLES[index];
  const nextRole = FLIPBOOK_ROLES[(index + 1) % FLIPBOOK_ROLES.length];

  return (
    <div className="relative mt-2 inline-block select-none">
      {/* Spiral metallic rings across the top edge */}
      <div
        className="pointer-events-none relative z-30 mx-auto -mb-2.5 flex w-[92%] justify-between px-2"
        aria-hidden="true"
      >
        {Array.from({ length: 12 }).map((_, idx) => (
          <div
            key={idx}
            className="h-5 w-2 rounded-full border-[2px] border-[#9b938c] bg-gradient-to-b from-[#f6f3ef] via-[#b8b0a8] to-[#5e5751] shadow-sm"
          />
        ))}
      </div>

      {/* Clickable 3D stacked flipbook */}
      <button
        type="button"
        onClick={() => setIndex((prev) => (prev + 1) % FLIPBOOK_ROLES.length)}
        aria-label={`Current role: ${currentRole}. Click to flip to next role.`}
        className="group relative block cursor-pointer text-left focus:outline-none"
        style={{ perspective: '1200px' }}
      >
        <div className="relative min-w-[270px] -rotate-[1.2deg] transition-transform duration-300 group-hover:rotate-0 sm:min-w-[360px] md:min-w-[430px]">
          {/* Underlying next page in stack */}
          <div className="flip-paper rounded-[1.15rem] px-6 pt-5 pb-5 sm:px-8 sm:pt-6 sm:pb-6">
            <div className="pointer-events-none absolute top-2 right-5 left-5 flex justify-between opacity-35">
              {Array.from({ length: 12 }).map((_, idx) => (
                <span key={idx} className="h-1.5 w-1.5 rounded-full bg-[#4a433d]" />
              ))}
            </div>
            <div className="py-1 text-[1.75rem] leading-[1.1] font-bold tracking-[-0.035em] text-[#1A1818]/25 sm:text-[2.45rem] md:text-[2.85rem]">
              {nextRole}
            </div>
            <div className="mt-1 flex items-center justify-between text-[10px] font-medium tracking-[0.14em] text-[#857878] tabular-nums">
              <span className="opacity-70">TAP TO FLIP</span>
              <span>
                {String(index + 1).padStart(2, '0')} /{' '}
                {String(FLIPBOOK_ROLES.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* Physical hinged top paper sheet flipping down on each step */}
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={currentRole}
              initial={{ rotateX: -74, opacity: 0.7 }}
              animate={{ rotateX: 0, opacity: 1 }}
              exit={{ rotateX: 88, opacity: 0 }}
              transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
              style={{
                transformOrigin: 'top center',
                backfaceVisibility: 'hidden',
              }}
              className="flip-paper absolute inset-0 z-20 rounded-[1.15rem] px-6 pt-5 pb-5 sm:px-8 sm:pt-6 sm:pb-6"
            >
              <div className="pointer-events-none absolute top-2 right-5 left-5 flex justify-between opacity-35">
                {Array.from({ length: 12 }).map((_, idx) => (
                  <span key={idx} className="h-1.5 w-1.5 rounded-full bg-[#4a433d]" />
                ))}
              </div>
              <div className="py-1 text-[1.75rem] leading-[1.1] font-bold tracking-[-0.035em] text-[#1A1818] sm:text-[2.45rem] md:text-[2.85rem]">
                {currentRole}
              </div>
              <div className="mt-1 flex items-center justify-between text-[10px] font-medium tracking-[0.14em] text-[#857878] tabular-nums">
                <span className="opacity-70">TAP TO FLIP</span>
                <span>
                  {String(index + 1).padStart(2, '0')} /{' '}
                  {String(FLIPBOOK_ROLES.length).padStart(2, '0')}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </button>
    </div>
  );
}
