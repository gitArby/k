import React, { useEffect, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LilyBloom, RomanticHeart } from './BotanicalMotifs';

export interface KissWave {
  id: number;
  message: string;
}

interface KissShowerOverlayProps {
  waves: KissWave[];
  activeToast: KissWave | null;
  onWaveComplete: (id: number) => void;
}

interface ParticleSpec {
  id: number;
  kind: 'lily-white' | 'lily-pink' | 'heart-rose' | 'heart-blush' | 'petal';
  leftPercent: number;
  delay: number;
  duration: number;
  sway: number;
  startRotate: number;
  endRotate: number;
  sizeClass: string;
}

function createWaveParticles(seed: number): ParticleSpec[] {
  const kinds: ParticleSpec['kind'][] = [
    'heart-rose',
    'petal',
    'lily-white',
    'heart-blush',
    'petal',
    'lily-pink',
  ];

  return Array.from({ length: 24 }, (_, idx) => {
    const pseudo = Math.sin(seed * 9301 + idx * 49297) * 10000;
    const rand = pseudo - Math.floor(pseudo);
    const kind = kinds[(idx + seed) % kinds.length];

    const sizeClass =
      kind === 'lily-white' || kind === 'lily-pink'
        ? rand > 0.5
          ? 'w-9 h-9 sm:w-11 sm:h-11'
          : 'w-7 h-7 sm:w-9 sm:h-9'
        : kind === 'petal'
          ? 'w-5 h-5 sm:w-6 sm:h-6'
          : rand > 0.5
            ? 'w-6 h-6 sm:w-7 sm:h-7'
            : 'w-4 h-4 sm:w-5 sm:h-5';

    return {
      id: idx,
      kind,
      leftPercent: 4 + ((idx * 4.1 + rand * 7) % 92),
      delay: (idx % 8) * 0.08 + rand * 0.25,
      duration: 2.7 + rand * 1.6,
      sway: (idx % 2 === 0 ? 1 : -1) * (24 + rand * 38),
      startRotate: -30 + rand * 60,
      endRotate: (idx % 2 === 0 ? 1 : -1) * (90 + rand * 130),
      sizeClass,
    };
  });
}

const PetalSvg: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path
      d="M14 2 C19.5 6.5, 22 14.5, 14 26 C6 14.5, 8.5 6.5, 14 2 Z"
      fill="#fbd4e4"
      stroke="#e590b4"
      strokeWidth="1"
    />
    <path d="M14 6 L14 21" stroke="#df76a2" strokeWidth="0.8" strokeOpacity="0.6" strokeLinecap="round" />
  </svg>
);

const SingleWave: React.FC<{ waveId: number; onComplete: (id: number) => void }> = ({
  waveId,
  onComplete,
}) => {
  const particles = useMemo(() => createWaveParticles(waveId), [waveId]);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      onComplete(waveId);
    }, 4800);
    return () => window.clearTimeout(timeout);
  }, [waveId, onComplete]);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      {particles.map((p) => (
        <motion.div
          key={`${waveId}-${p.id}`}
          initial={{
            y: '-10vh',
            x: 0,
            opacity: 0,
            rotate: p.startRotate,
            scale: 0.75,
          }}
          animate={{
            y: '112vh',
            x: [0, p.sway, -p.sway * 0.6, p.sway * 0.5],
            opacity: [0, 0.95, 0.95, 0],
            rotate: p.endRotate,
            scale: [0.75, 1.05, 0.95],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          style={{ left: `${p.leftPercent}%` }}
          className="absolute top-0"
        >
          {p.kind === 'lily-white' && <LilyBloom variant="white" className={`${p.sizeClass} drop-shadow-xs`} />}
          {p.kind === 'lily-pink' && <LilyBloom variant="pink" className={`${p.sizeClass} drop-shadow-xs`} />}
          {p.kind === 'heart-rose' && <RomanticHeart variant="rose" className={`${p.sizeClass} drop-shadow-xs`} />}
          {p.kind === 'heart-blush' && <RomanticHeart variant="blush" className={`${p.sizeClass} drop-shadow-xs`} />}
          {p.kind === 'petal' && <PetalSvg className={p.sizeClass} />}
        </motion.div>
      ))}
    </div>
  );
};

export const KissShowerOverlay: React.FC<KissShowerOverlayProps> = ({
  waves,
  activeToast,
  onWaveComplete,
}) => {
  return (
    <>
      {waves.map((wave) => (
        <SingleWave key={wave.id} waveId={wave.id} onComplete={onWaveComplete} />
      ))}

      {/* Zamilované upozornění nahoře uprostřed */}
      <div className="pointer-events-none fixed top-5 inset-x-4 z-50 flex justify-center">
        <AnimatePresence mode="wait">
          {activeToast && (
            <motion.div
              key={activeToast.id}
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: -18, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.94 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="glass-rose flex items-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-medium text-[#5c1b36] shadow-[0_14px_34px_-8px_rgba(182,54,107,0.32)]"
            >
              <LilyBloom variant="pink" className="h-5 w-5 shrink-0" />
              <span>{activeToast.message}</span>
              <RomanticHeart variant="rose" className="h-4 w-4 shrink-0" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};
