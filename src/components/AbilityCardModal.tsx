import { useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import abilityPortrait from '../assets/ability-card-portrait.webp';
import { PORTFOLIO_OWNER, SKILL_DOORS } from '../data/portfolioData';
import './AbilityCardModal.css';

interface AbilityCardModalProps {
  open: boolean;
  onClose: () => void;
}

interface SoundEngine {
  unlock: () => Promise<void>;
  isUnlocked: () => boolean;
  isMuted: () => boolean;
  setMuted: (muted: boolean) => void;
  blip: () => void;
  enter: () => void;
  move: (x: number, y: number, normalizedX: number) => void;
  leave: () => void;
  flip: (toBack: boolean) => void;
  intro: () => void;
  close: () => void;
}

interface DustStyle extends CSSProperties {
  '--size': string;
  '--duration': string;
  '--delay': string;
  '--drift': string;
}

const PENTATONIC = [1046.5, 1174.7, 1318.5, 1568, 1760, 2093, 2349, 2637, 3136];
const MOVE_SYMBOLS = ['</>', '{ }', '◐', '✦'];
const MOVE_COLORS = [
  ['#7cc7ff', '#2a6fb0'],
  ['#8be39b', '#2f8a4a'],
  ['#ffb3d1', '#b04a78'],
  ['#ffd27a', '#b8782a'],
];

function createSoundEngine(): SoundEngine | null {
  if (typeof window.AudioContext === 'undefined') return null;

  const context = new window.AudioContext();
  const compressor = context.createDynamicsCompressor();
  compressor.connect(context.destination);
  const master = context.createGain();
  master.gain.value = 0.62;
  master.connect(compressor);
  const dry = context.createGain();
  dry.connect(master);
  const convolver = context.createConvolver();
  const impulseLength = Math.floor(context.sampleRate * 1.8);
  const impulse = context.createBuffer(2, impulseLength, context.sampleRate);

  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel);
    for (let index = 0; index < impulseLength; index += 1) {
      data[index] = (Math.random() * 2 - 1) * Math.pow(1 - index / impulseLength, 2.6);
    }
  }

  convolver.buffer = impulse;
  const wet = context.createGain();
  wet.gain.value = 0.5;
  convolver.connect(wet);
  wet.connect(master);
  const noise = context.createBuffer(1, context.sampleRate, context.sampleRate);
  const noiseData = noise.getChannelData(0);
  for (let index = 0; index < noiseData.length; index += 1) {
    noiseData[index] = Math.random() * 2 - 1;
  }

  let unlocked = false;
  let muted = false;
  let lastX: number | null = null;
  let lastY: number | null = null;
  let movement = 0;
  let lastNoteAt = 0;

  const route = (gain: GainNode) => {
    gain.connect(dry);
    gain.connect(convolver);
  };
  const isReady = () => unlocked && !muted && context.state !== 'closed';
  const tone = (
    frequency: number,
    at: number,
    duration: number,
    type: OscillatorType,
    volume: number,
    endFrequency?: number
  ) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, at);
    if (endFrequency) oscillator.frequency.exponentialRampToValueAtTime(endFrequency, at + duration);
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(volume, at + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + duration);
    oscillator.connect(gain);
    route(gain);
    oscillator.start(at);
    oscillator.stop(at + duration + 0.05);
  };
  const bell = (frequency: number, at: number, volume: number) => {
    tone(frequency, at, 0.8, 'sine', volume);
    tone(frequency * 2.76, at, 0.32, 'sine', volume * 0.32);
    tone(frequency * 0.5, at, 0.5, 'triangle', volume * 0.25);
  };
  const whoosh = (at: number, duration: number, startFrequency: number, endFrequency: number, volume: number) => {
    const source = context.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const bandpass = context.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.Q.value = 1.3;
    bandpass.frequency.setValueAtTime(startFrequency, at);
    bandpass.frequency.exponentialRampToValueAtTime(endFrequency, at + duration);
    const gain = context.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(volume, at + duration * 0.45);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + duration);
    source.connect(bandpass);
    bandpass.connect(gain);
    route(gain);
    source.start(at, Math.random() * 0.4);
    source.stop(at + duration + 0.05);
  };
  const thump = (at: number, volume: number) => tone(150, at, 0.24, 'sine', volume, 42);

  return {
    async unlock() {
      if (context.state === 'suspended') await context.resume();
      unlocked = true;
    },
    isUnlocked: () => unlocked,
    isMuted: () => muted,
    setMuted(value) {
      muted = value;
    },
    blip() {
      if (!isReady()) return;
      const at = context.currentTime;
      bell(PENTATONIC[5], at, 0.12);
      bell(PENTATONIC[7], at + 0.08, 0.1);
    },
    enter() {
      if (!isReady()) return;
      const at = context.currentTime;
      whoosh(at, 0.3, 700, 5200, 0.2);
      bell(PENTATONIC[4], at + 0.12, 0.09);
    },
    move(x, y, normalizedX) {
      if (!isReady()) return;
      if (lastX !== null && lastY !== null) movement += Math.hypot(x - lastX, y - lastY);
      lastX = x;
      lastY = y;
      const now = performance.now();
      if (movement > 46 && now - lastNoteAt > 85) {
        const note = Math.max(0, Math.min(8, Math.floor(normalizedX * 9 + (Math.random() * 2 - 1))));
        bell(PENTATONIC[note], context.currentTime, 0.045 + (Math.min(movement, 200) / 200) * 0.05);
        movement = 0;
        lastNoteAt = now;
      }
    },
    leave() {
      lastX = null;
      movement = 0;
    },
    flip(toBack) {
      if (!isReady()) return;
      const at = context.currentTime;
      whoosh(at, 0.42, toBack ? 260 : 3400, toBack ? 3400 : 260, 0.62);
      thump(at + 0.04, 0.55);
      bell(toBack ? 1318.5 : 1568, at + 0.34, 0.17);
      bell(toBack ? 1975.5 : 2093, at + 0.4, 0.12);
      for (let index = 0; index < 4; index += 1) {
        const note = 3 + Math.floor(Math.random() * 6);
        bell(PENTATONIC[note], at + 0.46 + index * 0.06, 0.05);
      }
    },
    intro() {
      if (!isReady()) return;
      const at = context.currentTime;
      const oscillator = context.createOscillator();
      const lowpass = context.createBiquadFilter();
      const gain = context.createGain();
      oscillator.type = 'sawtooth';
      oscillator.frequency.setValueAtTime(110, at);
      oscillator.frequency.exponentialRampToValueAtTime(880, at + 0.9);
      lowpass.type = 'lowpass';
      lowpass.frequency.setValueAtTime(300, at);
      lowpass.frequency.exponentialRampToValueAtTime(7000, at + 0.9);
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(0.1, at + 0.7);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 1);
      oscillator.connect(lowpass);
      lowpass.connect(gain);
      route(gain);
      oscillator.start(at);
      oscillator.stop(at + 1.1);
      whoosh(at, 0.9, 300, 6000, 0.35);
      [1046.5, 1318.5, 1568, 2093, 2637].forEach((frequency, index) => {
        bell(frequency, at + 0.4 + index * 0.075, 0.13);
      });
      thump(at + 0.85, 0.6);
      for (let index = 0; index < 7; index += 1) {
        bell(PENTATONIC[Math.floor(Math.random() * PENTATONIC.length)], at + 0.95 + index * 0.055, 0.05);
      }
    },
    close() {
      if (context.state !== 'closed') void context.close();
    },
  };
}

const lerp = (from: number, to: number, amount: number) => from + (to - from) * amount;
const easeOut = (value: number) => 1 - Math.pow(1 - value, 4);

export function AbilityCardModal({ open, onClose }: AbilityCardModalProps) {
  const [flipped, setFlipped] = useState(false);
  const [soundState, setSoundState] = useState<'idle' | 'on' | 'off' | 'unavailable' | 'error'>('idle');
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const soundRef = useRef<SoundEngine | null>(null);
  const flippedRef = useRef(false);
  const onCloseRef = useRef(onClose);
  const pointerRef = useRef({
    targetX: 0.5,
    targetY: 0.5,
    currentX: 0.5,
    currentY: 0.5,
    hovering: false,
  });

  const dust = useMemo(
    () =>
      Array.from({ length: 26 }, (_, index) => ({
        id: index,
        left: `${(index * 37 + 13) % 100}%`,
        size: `${2 + ((index * 7) % 4)}px`,
        duration: `${9 + ((index * 11) % 10)}s`,
        delay: `${-((index * 3) % 14)}s`,
        drift: `${((index * 29) % 160) - 80}px`,
      })),
    []
  );

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    const stage = stageRef.current;
    const card = cardRef.current;
    if (!stage || !card) return;

    setFlipped(false);
    setSoundState('idle');
    flippedRef.current = false;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = pointerRef.current;
    pointer.targetX = 0.5;
    pointer.targetY = 0.5;
    pointer.currentX = 0.5;
    pointer.currentY = 0.5;
    pointer.hovering = false;
    let angle = 0;
    let opacity = 0.62;
    let intro = reduceMotion ? 1 : 0;
    const startedAt = performance.now();
    let animationFrame = 0;

    const frame = (now: number) => {
      const seconds = (now - startedAt) / 1000;
      if (!pointer.hovering && !reduceMotion) {
        pointer.targetX = 0.5 + Math.sin(seconds * 0.9) * 0.32;
        pointer.targetY = 0.5 + Math.cos(seconds * 0.7) * 0.26;
      }
      pointer.currentX = lerp(pointer.currentX, pointer.targetX, pointer.hovering ? 0.14 : 0.05);
      pointer.currentY = lerp(pointer.currentY, pointer.targetY, pointer.hovering ? 0.14 : 0.05);
      angle = lerp(angle, flippedRef.current ? 180 : 0, 0.12);
      if (intro < 1) intro = Math.min(1, intro + 0.014);

      const entrance = easeOut(intro);
      const tiltX = (pointer.currentY - 0.5) * -24 * (pointer.hovering ? 1 : 0.7);
      const tiltY = (pointer.currentX - 0.5) * 28 * (pointer.hovering ? 1 : 0.7);
      const scale = (0.72 + 0.28 * entrance) * (pointer.hovering ? 1.035 : 1);
      opacity = lerp(opacity, pointer.hovering ? 1 : 0.62, 0.06);
      const rotationY = tiltY + angle + (1 - entrance) * -130;
      card.style.transform = `translateY(${(1 - entrance) * 60}px) rotateX(${tiltX}deg) rotateY(${rotationY}deg) scale(${scale})`;
      card.style.opacity = String(Math.min(1, entrance * 2.2));
      card.classList.toggle('is-flipped', Math.cos((rotationY * Math.PI) / 180) < 0);

      stage.style.setProperty('--mx', `${(pointer.currentX * 100).toFixed(1)}%`);
      stage.style.setProperty('--my', `${(pointer.currentY * 100).toFixed(1)}%`);
      stage.style.setProperty('--bx', `${(pointer.currentX * 100).toFixed(1)}%`);
      stage.style.setProperty('--by', `${(pointer.currentY * 100).toFixed(1)}%`);
      stage.style.setProperty('--px', (pointer.currentX - 0.5).toFixed(3));
      stage.style.setProperty('--py', (pointer.currentY - 0.5).toFixed(3));
      stage.style.setProperty('--opacity', opacity.toFixed(3));
      animationFrame = requestAnimationFrame(frame);
    };

    animationFrame = requestAnimationFrame(frame);
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') onCloseRef.current();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('keydown', handleKeyDown);
      soundRef.current?.close();
      soundRef.current = null;
    };
  }, [open]);

  const getSoundEngine = () => {
    if (!soundRef.current) soundRef.current = createSoundEngine();
    return soundRef.current;
  };

  const playFlipSound = async (toBack: boolean) => {
    const sound = getSoundEngine();
    if (!sound) {
      setSoundState('unavailable');
      return;
    }

    const wasUnlocked = sound.isUnlocked();
    try {
      await sound.unlock();
      if (!wasUnlocked) {
        sound.setMuted(false);
        setSoundState('on');
      } else if (sound.isMuted()) {
        return;
      }
      sound.flip(toBack);
    } catch {
      setSoundState('error');
    }
  };

  const flipCard = (event?: MouseEvent<HTMLDivElement>) => {
    if (event && stageRef.current && !stageRef.current.contains(event.target as Node)) return;
    const toBack = !flippedRef.current;
    flippedRef.current = toBack;
    setFlipped(toBack);
    void playFlipSound(toBack);
  };

  const handleStageKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      flipCard();
    }
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const pointer = pointerRef.current;
    pointer.targetX = Math.max(0, Math.min(1, x / rect.width));
    pointer.targetY = Math.max(0, Math.min(1, y / rect.height));
    pointer.hovering = true;
    soundRef.current?.move(event.clientX, event.clientY, pointer.targetX);
  };

  const handlePointerEnter = () => {
    pointerRef.current.hovering = true;
    soundRef.current?.enter();
  };

  const handlePointerLeave = () => {
    pointerRef.current.hovering = false;
    soundRef.current?.leave();
  };

  const toggleSound = async () => {
    const sound = getSoundEngine();
    if (!sound) {
      setSoundState('unavailable');
      return;
    }

    if (sound.isUnlocked()) {
      const nextMuted = !sound.isMuted();
      sound.setMuted(nextMuted);
      setSoundState(nextMuted ? 'off' : 'on');
      if (!nextMuted) sound.blip();
      return;
    }

    try {
      await sound.unlock();
      sound.setMuted(false);
      sound.intro();
      setSoundState('on');
    } catch {
      setSoundState('error');
    }
  };

  const soundLabel = {
    idle: 'Tap for sound',
    on: 'Sound on',
    off: 'Sound off',
    unavailable: 'Sound unavailable',
    error: 'Sound could not start',
  }[soundState];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${PORTFOLIO_OWNER.fullName} ability card`}
          className="ability-card-modal"
        >
          <div className="ability-card-dust" aria-hidden="true">
            {dust.map((particle) => (
              <i
                key={particle.id}
                style={
                  {
                    left: particle.left,
                    '--size': particle.size,
                    '--duration': particle.duration,
                    '--delay': particle.delay,
                    '--drift': particle.drift,
                  } as DustStyle
                }
              />
            ))}
          </div>

          <button className="ability-card-close" type="button" onClick={onClose} aria-label="Close ability card">
            <X aria-hidden="true" />
          </button>

          <div className="ability-card-wrap">
            <div
              className="ability-card-stage"
              ref={stageRef}
              tabIndex={0}
              role="button"
              aria-label={`${PORTFOLIO_OWNER.fullName} ability card. Press to flip.`}
              aria-pressed={flipped}
              onClick={flipCard}
              onKeyDown={handleStageKeyDown}
              onPointerMove={handlePointerMove}
              onPointerEnter={handlePointerEnter}
              onPointerLeave={handlePointerLeave}
            >
              <div className="ability-card-glow" />
              <div className="ability-card-card" ref={cardRef}>
                <div className="ability-card-face ability-card-front">
                  <div className="ability-card-body">
                    <div className="ability-fx ability-holo" />
                    <div className="ability-fx ability-holo2" />
                    <div className="ability-fx ability-sparkle" />
                    <div className="ability-fx ability-glare" />

                    <div className="ability-card-head">
                      <div className="ability-card-head-left">
                        <span className="ability-stage">BASIC</span>
                        <span className="ability-name">{PORTFOLIO_OWNER.fullName}</span>
                      </div>
                      <div className="ability-hp">HP <b>100</b></div>
                    </div>

                    <div className="ability-art">
                      <div className="ability-art-clip">
                        <div className="ability-rays" />
                        <div className="ability-grid" />
                        <div className="ability-ring" />
                        <div className="ability-glyphs" aria-hidden="true">
                          <span>&lt;/&gt;</span>
                          <span>✦</span>
                          <span>{'{ }'}</span>
                          <span>✦</span>
                        </div>
                        <div className="ability-fx ability-holo" />
                        <div className="ability-fx ability-holo2" />
                        <div className="ability-fx ability-sparkle" />
                        <div className="ability-fx ability-glare" />
                        <div className="ability-vignette" />
                        <div className="ability-chips">
                          {SKILL_DOORS[0].tools.slice(0, 4).map((tool) => <span key={tool}>{tool}</span>)}
                        </div>
                      </div>
                      <div className="ability-character">
                        <img
                          src={abilityPortrait}
                          alt="Abhishek Yadgalwad in a grey three-piece suit"
                          draggable={false}
                        />
                      </div>
                      <span className="ability-card-number">NO. 001 / 001</span>
                      <span className="ability-card-rarity">★ HOLO RARE</span>
                    </div>

                    <div className="ability-strap">{PORTFOLIO_OWNER.locationNote}</div>
                    <div className="ability-description">
                      <span className="ability-tag">ABILITY</span>
                      <p><b>Curious Builder</b> — turns ideas into real products.</p>
                    </div>

                    <div className="ability-moves">
                      {SKILL_DOORS.slice(0, 4).map((skill, index) => (
                        <div className="ability-move" key={skill.id}>
                          <span
                            className="ability-energy"
                            style={{
                              background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,.85), ${MOVE_COLORS[index][0]} 42%, ${MOVE_COLORS[index][1]})`,
                            }}
                            aria-hidden="true"
                          >
                            {MOVE_SYMBOLS[index]}
                          </span>
                          <div className="ability-move-copy">
                            <h4>{skill.title}</h4>
                            <small>{skill.tools.slice(0, 3).join(' · ')}</small>
                          </div>
                          <span className="ability-damage">{skill.statScore}</span>
                        </div>
                      ))}
                    </div>

                    <div className="ability-footer">
                      <div>weakness<b>Bugs ×2</b></div>
                      <div>resistance<b>Coffee −20</b></div>
                      <div>retreat<b>★ ★</b></div>
                    </div>
                    <div className="ability-credit">ABHISHEK YADGALWAD <span>·</span> PORTFOLIO</div>
                  </div>
                  <div className="ability-fx ability-gltop" />
                  <div className="ability-fx ability-sweep" />
                  <div className="ability-fx ability-edge" />
                </div>

                <div className="ability-card-face ability-card-back">
                  <div className="ability-back">
                    <div className="ability-fx ability-holo" />
                    <div className="ability-fx ability-holo2" />
                    <div className="ability-fx ability-sparkle" />
                    <div className="ability-fx ability-glare" />
                    <div className="ability-back-title">ABILITY CARD</div>
                    <div className="ability-emblem"><span>AY</span></div>
                    <div className="ability-back-credit">ABHISHEK YADGALWAD · PORTFOLIO</div>
                  </div>
                  <div className="ability-fx ability-gltop" />
                  <div className="ability-fx ability-sweep" />
                  <div className="ability-fx ability-edge" />
                </div>
              </div>
            </div>

            <button
              className={`ability-sound${soundState === 'on' ? ' is-on' : ''}`}
              type="button"
              aria-pressed={soundState === 'on'}
              onClick={() => void toggleSound()}
            >
              <i className="ability-eq" aria-hidden="true"><b /><b /><b /></i>
              <span>{soundLabel}</span>
            </button>
            <p className="ability-hint">
              <b>Move your cursor or finger</b> over the card to catch the light
              <br />
              Click or tap to flip
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
