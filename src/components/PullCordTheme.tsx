import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface PullCordThemeProps {
  theme: 'light' | 'dark';
  onToggle: () => void;
  ready?: boolean;
}

/**
 * Physics-driven hanging cord & wooden pull-knob switch.
 * Uses a damped spring-pendulum loop for natural sway, scroll-inertia reaction,
 * drag-to-pull tension, and click recoil + overhead warm lamp illumination.
 */
export function PullCordTheme({ theme, onToggle, ready = true }: PullCordThemeProps) {
  const [renderState, setRenderState] = useState({ angle: 0, pull: 0 });
  const [lampFlash, setLampFlash] = useState(false);

  const physRef = useRef({
    angle: 2.2, // slight initial entry swing
    angleVel: 0,
    pull: 0,
    pullVel: 0,
    dragging: false,
    dragStartY: 0,
    dragPulledPastThreshold: false,
    lastScrollY: typeof window !== 'undefined' ? window.scrollY : 0,
  });

  const triggerPullRecoil = useCallback(
    (impulseAngle = 2.8) => {
      const p = physRef.current;
      p.pull = Math.max(p.pull, 26);
      p.pullVel = 240;
      p.angleVel += impulseAngle * 14;
      setLampFlash(true);
      setTimeout(() => setLampFlash(false), 520);
      onToggle();
    },
    [onToggle]
  );

  // Entry drop-in impulse once preloader lifts
  useEffect(() => {
    if (!ready) return;
    const p = physRef.current;
    p.pull = -18;
    p.pullVel = 180;
    p.angle = 3.5;
    p.angleVel = -16;
  }, [ready]);

  // Subtle scroll-inertia kick so the hanging rope reacts to page scrolling
  useEffect(() => {
    const onScroll = () => {
      const p = physRef.current;
      const nowY = window.scrollY;
      const delta = nowY - p.lastScrollY;
      p.lastScrollY = nowY;
      const clamped = Math.max(-24, Math.min(24, delta));
      p.angleVel += clamped * 0.28;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Main damped spring-pendulum animation loop
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.033);
      lastTime = now;
      const p = physRef.current;

      // Ambient gentle air-current excitation
      const breeze = Math.sin(now * 0.0014) * 0.55 + Math.cos(now * 0.0023) * 0.25;

      // Pendulum angular spring + damping
      const angleTarget = breeze;
      const angleForce = (angleTarget - p.angle) * 26 - p.angleVel * 3.1;
      p.angleVel += angleForce * dt;
      p.angle += p.angleVel * dt;

      // Vertical cord stretch spring when not actively dragging
      if (!p.dragging) {
        const pullForce = (0 - p.pull) * 195 - p.pullVel * 14.5;
        p.pullVel += pullForce * dt;
        p.pull += p.pullVel * dt;
      }

      setRenderState({
        angle: Number(p.angle.toFixed(2)),
        pull: Number(p.pull.toFixed(2)),
      });

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    const p = physRef.current;
    p.dragging = true;
    p.dragStartY = e.clientY;
    p.dragPulledPastThreshold = false;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const p = physRef.current;
    if (!p.dragging) {
      // Gentle hover nudge
      const rect = e.currentTarget.getBoundingClientRect();
      const offsetX = e.clientX - (rect.left + rect.width / 2);
      p.angleVel += Math.max(-1.2, Math.min(1.2, -offsetX * 0.08));
      return;
    }

    const dy = Math.max(-4, Math.min(44, e.clientY - p.dragStartY));
    p.pull = dy;
    if (dy >= 24 && !p.dragPulledPastThreshold) {
      p.dragPulledPastThreshold = true;
      setLampFlash(true);
      setTimeout(() => setLampFlash(false), 520);
      onToggle();
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const p = physRef.current;
    if (!p.dragging) return;
    p.dragging = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    // If user clicked (didn't drag past threshold), trigger full pull + recoil
    if (!p.dragPulledPastThreshold) {
      triggerPullRecoil(p.angle >= 0 ? -3.2 : 3.2);
    } else {
      p.pullVel = -160;
      p.angleVel += (Math.random() > 0.5 ? 1 : -1) * 24;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerPullRecoil(2.5);
    }
  };

  // Dynamic SVG rope geometry (curves naturally with pendulum angle & vertical stretch)
  const baseLength = 96;
  const ropeEndY = baseLength + Math.max(-14, renderState.pull);
  const swayX = Math.sin((renderState.angle * Math.PI) / 180) * ropeEndY * 0.9;
  const ctrlX = 24 + swayX * 0.42;
  const endX = 24 + swayX;

  return (
    <>
      {/* Overhead Lamp Ambient Light Cone (illuminates top-right softly in Dark Mode & on pull) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 z-30 h-[420px] w-[420px] transition-opacity duration-700"
        style={{
          opacity: theme === 'dark' ? 0.72 : lampFlash ? 0.4 : 0.14,
          background:
            theme === 'dark'
              ? 'radial-gradient(circle at 86% -4%, rgba(255, 214, 150, 0.22) 0%, rgba(232, 185, 118, 0.08) 38%, transparent 72%)'
              : 'radial-gradient(circle at 86% -4%, rgba(255, 232, 195, 0.35) 0%, transparent 65%)',
        }}
      />

      {/* Pull-ripple light flash when toggling */}
      <AnimatePresence>
        {lampFlash && (
          <motion.div
            initial={{ opacity: 0.45, scale: 0.65 }}
            animate={{ opacity: 0, scale: 1.85 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            aria-hidden="true"
            className="pointer-events-none fixed -top-24 -right-24 z-30 h-96 w-96 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 222, 165, 0.36) 0%, transparent 70%)',
            }}
          />
        )}
      </AnimatePresence>

      {/* Hanging Lamp Canopy + Curved Physics Rope + Wooden Acorn Knob */}
      <div className="fixed top-0 right-3 z-50 md:right-6">
        {/* Small brass ceiling / lamp-cord anchor */}
        <div className="mx-auto flex flex-col items-center" aria-hidden="true">
          <div className="h-2.5 w-7 rounded-b-full border-x border-b border-black/20 bg-gradient-to-b from-[#493e36] to-[#231d19] shadow-md" />
          <div
            className={`h-1.5 w-3 rounded-b-full transition-colors duration-500 ${
              theme === 'dark'
                ? 'bg-[#f6d98a] shadow-[0_2px_12px_rgba(255,214,130,0.75)]'
                : 'bg-[#b5975a]'
            }`}
          />
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={theme === 'dark'}
          aria-label="Dark mode (pull the cord)"
          title={theme === 'dark' ? 'Pull or drag cord for light mode' : 'Pull or drag cord for dark mode'}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onKeyDown={handleKeyDown}
          className="group relative -mt-1 block cursor-grab touch-none select-none focus:outline-none active:cursor-grabbing"
        >
          <svg
            width="48"
            height={Math.max(138, ropeEndY + 42)}
            viewBox={`0 0 48 ${Math.max(138, ropeEndY + 42)}`}
            className="overflow-visible"
          >
            <defs>
              <linearGradient id="cord-weave" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ded5ca" />
                <stop offset="50%" stopColor="#bcae9d" />
                <stop offset="100%" stopColor="#8d7d6b" />
              </linearGradient>
              <radialGradient id="acorn-wood" cx="35%" cy="28%" r="72%">
                <stop offset="0%" stopColor="#b87e52" />
                <stop offset="55%" stopColor="#724323" />
                <stop offset="100%" stopColor="#351b0c" />
              </radialGradient>
              <linearGradient id="brass-collar" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#9c772e" />
                <stop offset="50%" stopColor="#f2da9a" />
                <stop offset="100%" stopColor="#8c6724" />
              </linearGradient>
            </defs>

            {/* Rope shadow */}
            <path
              d={`M 26 0 Q ${ctrlX + 2} ${ropeEndY * 0.55}, ${endX + 2} ${ropeEndY}`}
              fill="none"
              stroke={`rgba(0,0,0,var(--cord-shadow))`}
              strokeWidth="3.5"
              strokeLinecap="round"
              style={{ filter: 'blur(2px)' }}
            />

            {/* Woven hanging cord with natural curve */}
            <path
              d={`M 24 0 Q ${ctrlX} ${ropeEndY * 0.55}, ${endX} ${ropeEndY}`}
              fill="none"
              stroke="url(#cord-weave)"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d={`M 24 0 Q ${ctrlX} ${ropeEndY * 0.55}, ${endX} ${ropeEndY}`}
              fill="none"
              stroke="rgba(40,30,22,0.32)"
              strokeWidth="2.8"
              strokeDasharray="2 3"
              strokeLinecap="round"
            />

            {/* Brass ferrule + Turned Wooden Acorn Pull Knob */}
            <g
              transform={`translate(${endX}, ${ropeEndY}) rotate(${-renderState.angle * 1.15})`}
            >
              {/* Drop shadow under knob */}
              <ellipse
                cx="2"
                cy="18"
                rx="8"
                ry="14"
                fill={`rgba(0,0,0,var(--cord-shadow))`}
                style={{ filter: 'blur(4px)' }}
              />
              {/* Brass collar */}
              <rect x="-3.5" y="-1" width="7" height="5" rx="1.5" fill="url(#brass-collar)" />
              {/* Wooden acorn body */}
              <path
                d="M -7 12 C -7 5, -3.5 3.5, 0 3.5 C 3.5 3.5, 7 5, 7 12 C 7 21, 3.8 29, 0 30.5 C -3.8 29, -7 21, -7 12 Z"
                fill="url(#acorn-wood)"
              />
              {/* Subtle specular highlight */}
              <ellipse
                cx="-2.3"
                cy="11"
                rx="1.6"
                ry="4.2"
                fill="rgba(255, 228, 195, 0.28)"
              />
            </g>
          </svg>
        </button>
      </div>
    </>
  );
}
