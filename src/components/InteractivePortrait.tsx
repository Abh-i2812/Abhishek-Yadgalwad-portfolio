import { useEffect, useRef } from 'react';

interface InteractivePortraitProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  shadowClassName?: string;
}

/**
 * Renders the portrait fixed in place in natural color at rest,
 * and smoothly blends a feathered round Black & White lens around the cursor.
 */
export function InteractivePortrait({
  src,
  alt,
  className = '',
  imgClassName = '',
  shadowClassName = '',
}: InteractivePortraitProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const bwLayerRef = useRef<HTMLImageElement>(null);

  const stateRef = useRef({
    targetX: 50,
    targetY: 42,
    currX: 50,
    currY: 42,
    targetR: 0,
    currR: 0,
    active: false,
    rafId: 0,
  });

  const startLoop = () => {
    const s = stateRef.current;
    if (s.rafId) return;

    const tick = () => {
      const el = bwLayerRef.current;
      if (!el) {
        s.rafId = 0;
        return;
      }

      // Smooth exponential damping for liquid round cursor tracking
      s.currX += (s.targetX - s.currX) * 0.16;
      s.currY += (s.targetY - s.currY) * 0.16;
      s.currR += (s.targetR - s.currR) * 0.12;

      el.style.setProperty('--px', `${s.currX.toFixed(2)}%`);
      el.style.setProperty('--py', `${s.currY.toFixed(2)}%`);
      el.style.setProperty('--lens-r', `${s.currR.toFixed(1)}px`);

      const settled =
        Math.abs(s.targetX - s.currX) < 0.05 &&
        Math.abs(s.targetY - s.currY) < 0.05 &&
        Math.abs(s.targetR - s.currR) < 0.4;

      if (settled && !s.active) {
        s.currR = 0;
        el.style.setProperty('--lens-r', '0px');
        s.rafId = 0;
        return;
      }

      s.rafId = requestAnimationFrame(tick);
    };

    s.rafId = requestAnimationFrame(tick);
  };

  useEffect(() => {
    return () => {
      if (stateRef.current.rafId) {
        cancelAnimationFrame(stateRef.current.rafId);
      }
    };
  }, []);

  const updatePointer = (e: React.PointerEvent<HTMLDivElement>, snap = false) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const py = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    const s = stateRef.current;
    s.targetX = px;
    s.targetY = py;
    if (snap) {
      s.currX = px;
      s.currY = py;
    }
  };

  const getLensRadius = () => {
    const width = stageRef.current?.getBoundingClientRect().width ?? 420;
    return Math.round(Math.max(150, Math.min(240, width * 0.48)));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') {
      const s = stateRef.current;
      updatePointer(e, !s.active);
      s.active = !s.active;
      s.targetR = s.active ? getLensRadius() : 0;
      startLoop();
    }
  };

  return (
    <div
      ref={stageRef}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') {
          const s = stateRef.current;
          updatePointer(e, true);
          s.active = true;
          s.targetR = getLensRadius();
          startLoop();
        }
      }}
      onPointerMove={(e) => {
        if (e.pointerType === 'mouse') {
          updatePointer(e);
          startLoop();
        }
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') {
          const s = stateRef.current;
          updatePointer(e);
          s.active = false;
          s.targetR = 0;
          startLoop();
        }
      }}
      onPointerUp={handlePointerUp}
      className={`person-stage relative cursor-pointer select-none ${className}`}
    >
      {/* Base Layer: Normal Full Natural Color at rest */}
      <img
        src={src}
        alt={alt}
        draggable={false}
        className={`person-color-base relative z-10 block ${imgClassName} ${shadowClassName}`}
      />

      {/* Overlay Layer: Smooth feathered round Black & White lens tracking cursor */}
      <img
        ref={bwLayerRef}
        src={src}
        alt=""
        aria-hidden="true"
        draggable={false}
        className={`person-bw-layer pointer-events-none absolute inset-0 z-20 block ${imgClassName}`}
      />
    </div>
  );
}
