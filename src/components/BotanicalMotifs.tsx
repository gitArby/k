import React, { useId } from 'react';
import { motion } from 'framer-motion';

interface LilyBloomProps {
  className?: string;
  variant?: 'white' | 'pink' | 'gold';
}

/**
 * Čistá autorská SVG ilustrace rozkvetlé lilie (6 okvětních lístků, jemná žilnatina, tyčinky).
 */
export const LilyBloom: React.FC<LilyBloomProps> = ({
  className = 'w-16 h-16',
  variant = 'pink',
}) => {
  const uid = useId().replace(/:/g, '');

  const palette =
    variant === 'white'
      ? {
          petalOuter: '#ffffff',
          petalMid: '#fff5f8',
          petalInner: '#f7c5d8',
          stroke: '#e8acc4',
          vein: '#f2adc8',
          stamen: '#d89b6a',
          anther: '#c9727f',
          centerGlow: '#fde2ec',
        }
      : variant === 'gold'
        ? {
            petalOuter: '#fff6e4',
            petalMid: '#f2d39c',
            petalInner: '#c48a47',
            stroke: '#e7c483',
            vein: '#d9ab64',
            stamen: '#f4d9a6',
            anther: '#e0a552',
            centerGlow: '#6e2038',
          }
        : {
            petalOuter: '#fff9fb',
            petalMid: '#fbd6e5',
            petalInner: '#e787b0',
            stroke: '#e28eb2',
            vein: '#d96c9b',
            stamen: '#d9986c',
            anther: '#b8426f',
            centerGlow: '#f9bfd6',
          };

  const backAngles = [30, 150, 270];
  const frontAngles = [90, 210, 330];

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`petal-back-${uid}`} x1="60" y1="60" x2="60" y2="8" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.petalInner} />
          <stop offset="42%" stopColor={palette.petalMid} />
          <stop offset="100%" stopColor={palette.petalOuter} />
        </linearGradient>
        <linearGradient id={`petal-front-${uid}`} x1="60" y1="60" x2="60" y2="6" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.petalInner} />
          <stop offset="36%" stopColor={palette.petalMid} />
          <stop offset="100%" stopColor={palette.petalOuter} />
        </linearGradient>
        <radialGradient id={`center-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={palette.centerGlow} stopOpacity="0.95" />
          <stop offset="100%" stopColor={palette.centerGlow} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Zadní trojice okvětních lístků */}
      {backAngles.map((angle) => (
        <g key={`back-${angle}`} transform={`rotate(${angle} 60 60)`}>
          <path
            d="M60 60 C48 47 45 27 60 11 C75 27 72 47 60 60 Z"
            fill={`url(#petal-back-${uid})`}
            stroke={palette.stroke}
            strokeWidth="1.05"
            strokeLinejoin="round"
            opacity="0.92"
          />
          <path
            d="M60 56 C60 41 60 28 60 18"
            stroke={palette.vein}
            strokeWidth="0.9"
            strokeLinecap="round"
            opacity="0.55"
          />
        </g>
      ))}

      {/* Přední trojice okvětních lístků (typický hvězdicovitý tvar lilie) */}
      {frontAngles.map((angle) => (
        <g key={`front-${angle}`} transform={`rotate(${angle} 60 60)`}>
          <path
            d="M60 60 C45 47 43 24 60 7 C77 24 75 47 60 60 Z"
            fill={`url(#petal-front-${uid})`}
            stroke={palette.stroke}
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          <path
            d="M60 57 C59.5 41 60 27 60 14"
            stroke={palette.vein}
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.65"
          />
          {/* Jemné tečky uprostřed lístku lilie */}
          <circle cx="57" cy="46" r="1.1" fill={palette.anther} opacity="0.45" />
          <circle cx="63" cy="44" r="1.0" fill={palette.anther} opacity="0.45" />
          <circle cx="60" cy="40" r="0.9" fill={palette.anther} opacity="0.35" />
        </g>
      ))}

      {/* Měkký střed */}
      <circle cx="60" cy="60" r="12" fill={`url(#center-${uid})`} />

      {/* Tyčinky lilie s prašníky */}
      {[
        { cx: 52, cy: 49, ax: 47, ay: 43, rot: -38 },
        { cx: 68, cy: 50, ax: 73, ay: 44, rot: 36 },
        { cx: 50, cy: 64, ax: 44, ay: 68, rot: -115 },
        { cx: 70, cy: 65, ax: 76, ay: 69, rot: 115 },
        { cx: 60, cy: 70, ax: 60, ay: 77, rot: 0 },
      ].map((st, idx) => (
        <g key={idx}>
          <path
            d={`M60 60 Q${st.cx} ${st.cy} ${st.ax} ${st.ay}`}
            stroke={palette.stamen}
            strokeWidth="1.2"
            strokeLinecap="round"
            fill="none"
          />
          <ellipse
            cx={st.ax}
            cy={st.ay}
            rx="2.6"
            ry="1.3"
            transform={`rotate(${st.rot} ${st.ax} ${st.ay})`}
            fill={palette.anther}
          />
        </g>
      ))}

      {/* Pestík uprostřed */}
      <circle cx="60" cy="60" r="2.6" fill={palette.petalOuter} stroke={palette.anther} strokeWidth="1" />
    </svg>
  );
};

interface RomanticHeartProps {
  className?: string;
  variant?: 'rose' | 'blush' | 'outline' | 'gold' | 'white';
}

/**
 * Jemné romantické SVG srdíčko.
 */
export const RomanticHeart: React.FC<RomanticHeartProps> = ({
  className = 'w-5 h-5',
  variant = 'rose',
}) => {
  const uid = useId().replace(/:/g, '');

  if (variant === 'outline') {
    return (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <path
          d="M16 27.2C16 27.2 4.5 19.7 4.5 11.4C4.5 7.7 7.4 4.8 11 4.8C13.2 4.8 15 6 16 7.8C17 6 18.8 4.8 21 4.8C24.6 4.8 27.5 7.7 27.5 11.4C27.5 19.7 16 27.2 16 27.2Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  const stops =
    variant === 'gold'
      ? ['#fae5ba', '#c8954e']
      : variant === 'blush'
        ? ['#fde0ec', '#f39cc0']
        : variant === 'white'
          ? ['#ffffff', '#fce6ef']
          : ['#f579a8', '#c7346f'];

  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`heart-${uid}`} x1="6" y1="6" x2="26" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={stops[0]} />
          <stop offset="100%" stopColor={stops[1]} />
        </linearGradient>
      </defs>
      <path
        d="M16 27.4C16 27.4 4.4 19.8 4.4 11.4C4.4 7.6 7.3 4.6 11 4.6C13.2 4.6 15 5.9 16 7.7C17 5.9 18.8 4.6 21 4.6C24.7 4.6 27.6 7.6 27.6 11.4C27.6 19.8 16 27.4 16 27.4Z"
        fill={`url(#heart-${uid})`}
      />
      <path
        d="M10.4 8.2C8.6 8.3 7.3 9.7 7.3 11.5"
        stroke="#ffffff"
        strokeOpacity="0.55"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
};

interface LilyCornerSprigProps {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  variant?: 'classic' | 'gold';
  className?: string;
}

/**
 * Rohová botanická dekorace z lilií, lístků a malých srdíček.
 */
export const LilyCornerSprig: React.FC<LilyCornerSprigProps> = ({
  position,
  variant = 'classic',
  className = '',
}) => {
  const flipClass =
    position === 'top-right'
      ? '-scale-x-100'
      : position === 'bottom-left'
        ? '-scale-y-100'
        : position === 'bottom-right'
          ? '-scale-x-100 -scale-y-100'
          : '';

  const stemStroke = variant === 'gold' ? '#dfba76' : '#e49bb9';
  const leafFill = variant === 'gold' ? 'rgba(227, 189, 121, 0.24)' : 'rgba(247, 198, 219, 0.45)';
  const leafStroke = variant === 'gold' ? '#d8ae66' : '#df8eb1';

  return (
    <div className={`pointer-events-none select-none ${flipClass} ${className}`} aria-hidden="true">
      <div className="relative w-36 h-36 sm:w-48 sm:h-48">
        <svg viewBox="0 0 180 180" fill="none" className="w-full h-full">
          {/* Jemné stonky */}
          <path
            d="M16 14 C36 44, 62 72, 118 82"
            stroke={stemStroke}
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.7"
          />
          <path
            d="M18 18 C40 58, 52 96, 48 148"
            stroke={stemStroke}
            strokeWidth="1.35"
            strokeLinecap="round"
            opacity="0.65"
          />
          {/* Kopinaté lístky lilie */}
          <path
            d="M54 54 C74 44, 98 46, 114 60 C92 64, 70 64, 54 54 Z"
            fill={leafFill}
            stroke={leafStroke}
            strokeWidth="1"
          />
          <path
            d="M44 76 C58 94, 62 118, 52 138 C38 118, 36 96, 44 76 Z"
            fill={leafFill}
            stroke={leafStroke}
            strokeWidth="1"
          />
          <path
            d="M84 74 C104 70, 126 76, 142 90 C122 92, 100 88, 84 74 Z"
            fill={leafFill}
            stroke={leafStroke}
            strokeWidth="0.95"
            opacity="0.8"
          />
          {/* Malé poupě lilie */}
          <path
            d="M114 82 C126 76, 140 78, 148 86 C138 92, 124 91, 114 82 Z"
            fill={variant === 'gold' ? '#f1d299' : '#fbe0ec'}
            stroke={leafStroke}
            strokeWidth="1"
          />
        </svg>

        {/* Hlavní bílá lilie */}
        <div className="absolute top-1 left-1 w-20 h-20 sm:w-24 sm:h-24">
          <LilyBloom variant={variant === 'gold' ? 'gold' : 'white'} className="w-full h-full drop-shadow-sm" />
        </div>

        {/* Menší růžová lilie */}
        <div className="absolute top-12 left-14 sm:top-16 sm:left-20 w-12 h-12 sm:w-14 sm:h-14 rotate-12">
          <LilyBloom variant={variant === 'gold' ? 'gold' : 'pink'} className="w-full h-full" />
        </div>

        {/* Drobná srdíčka */}
        <div className="absolute top-7 left-24 sm:left-32 w-4 h-4 rotate-12 opacity-80">
          <RomanticHeart variant={variant === 'gold' ? 'gold' : 'rose'} className="w-full h-full" />
        </div>
        <div className="absolute top-24 left-8 sm:top-32 sm:left-10 w-3.5 h-3.5 -rotate-12 opacity-70">
          <RomanticHeart variant={variant === 'gold' ? 'gold' : 'blush'} className="w-full h-full" />
        </div>
      </div>
    </div>
  );
};

interface LilyDividerProps {
  variant?: 'classic' | 'gold';
  className?: string;
}

/**
 * Romantický oddělovač sekcí s lilií a srdíčky.
 */
export const LilyDivider: React.FC<LilyDividerProps> = ({
  variant = 'classic',
  className = 'my-12 sm:my-16',
}) => {
  const lineGradient =
    variant === 'gold'
      ? 'from-transparent via-[#e1bb78]/55 to-transparent'
      : 'from-transparent via-[#e593b6]/60 to-transparent';

  return (
    <div className={`flex items-center justify-center gap-3 sm:gap-5 px-6 ${className}`} aria-hidden="true">
      <div className={`h-px flex-1 max-w-36 bg-gradient-to-r ${lineGradient}`} />
      <RomanticHeart
        variant={variant === 'gold' ? 'gold' : 'blush'}
        className="w-3.5 h-3.5 -rotate-12 opacity-80"
      />
      <LilyBloom
        variant={variant === 'gold' ? 'gold' : 'pink'}
        className="w-10 h-10 sm:w-12 sm:h-12 drop-shadow-xs"
      />
      <RomanticHeart
        variant={variant === 'gold' ? 'gold' : 'blush'}
        className="w-3.5 h-3.5 rotate-12 opacity-80"
      />
      <div className={`h-px flex-1 max-w-36 bg-gradient-to-l ${lineGradient}`} />
    </div>
  );
};

interface FloatingItem {
  id: number;
  type: 'lily-white' | 'lily-pink' | 'heart-rose' | 'heart-blush' | 'heart-outline';
  left: string;
  top: string;
  size: string;
  opacity: number;
  duration: string;
  delay: string;
  rotate: number;
}

const FLOATING_ITEMS: FloatingItem[] = [
  { id: 1, type: 'lily-white', left: '4%', top: '10%', size: 'w-14 h-14 sm:w-20 sm:h-20', opacity: 0.28, duration: '21s', delay: '0s', rotate: -14 },
  { id: 2, type: 'heart-blush', left: '16%', top: '28%', size: 'w-5 h-5 sm:w-6 sm:h-6', opacity: 0.34, duration: '15s', delay: '-3s', rotate: 12 },
  { id: 3, type: 'lily-pink', left: '88%', top: '12%', size: 'w-12 h-12 sm:w-16 sm:h-16', opacity: 0.25, duration: '23s', delay: '-6s', rotate: 18 },
  { id: 4, type: 'heart-outline', left: '78%', top: '34%', size: 'w-6 h-6', opacity: 0.22, duration: '17s', delay: '-9s', rotate: -10 },
  { id: 5, type: 'lily-white', left: '9%', top: '54%', size: 'w-16 h-16 sm:w-22 sm:h-22', opacity: 0.24, duration: '25s', delay: '-4s', rotate: 10 },
  { id: 6, type: 'heart-rose', left: '26%', top: '68%', size: 'w-4 h-4 sm:w-5 sm:h-5', opacity: 0.24, duration: '16s', delay: '-11s', rotate: -15 },
  { id: 7, type: 'lily-pink', left: '86%', top: '58%', size: 'w-14 h-14 sm:w-18 sm:h-18', opacity: 0.26, duration: '22s', delay: '-2s', rotate: -20 },
  { id: 8, type: 'heart-blush', left: '72%', top: '76%', size: 'w-5 h-5', opacity: 0.3, duration: '18s', delay: '-7s', rotate: 16 },
  { id: 9, type: 'lily-white', left: '14%', top: '86%', size: 'w-12 h-12 sm:w-16 sm:h-16', opacity: 0.25, duration: '24s', delay: '-13s', rotate: 22 },
  { id: 10, type: 'heart-outline', left: '91%', top: '84%', size: 'w-5 h-5', opacity: 0.24, duration: '19s', delay: '-5s', rotate: -8 },
  { id: 11, type: 'heart-rose', left: '48%', top: '18%', size: 'w-4 h-4', opacity: 0.2, duration: '20s', delay: '-8s', rotate: 9 },
  { id: 12, type: 'lily-pink', left: '52%', top: '90%', size: 'w-12 h-12', opacity: 0.22, duration: '26s', delay: '-10s', rotate: -12 },
];

/**
 * Velmi jemné, pomalu plující lilie a srdíčka na pozadí celého webu.
 * Neruší čitelnost textu a neblokují klikání.
 */
export const FloatingAmbientMotifs: React.FC = () => {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none"
      aria-hidden="true"
    >
      {FLOATING_ITEMS.map((item) => (
        <div
          key={item.id}
          className="absolute animate-float-drift"
          style={
            {
              left: item.left,
              top: item.top,
              opacity: item.opacity,
              '--drift-duration': item.duration,
              '--drift-delay': item.delay,
            } as React.CSSProperties
          }
        >
          <div style={{ transform: `rotate(${item.rotate}deg)` }}>
            {item.type === 'lily-white' && <LilyBloom variant="white" className={item.size} />}
            {item.type === 'lily-pink' && <LilyBloom variant="pink" className={item.size} />}
            {item.type === 'heart-rose' && <RomanticHeart variant="rose" className={item.size} />}
            {item.type === 'heart-blush' && <RomanticHeart variant="blush" className={item.size} />}
            {item.type === 'heart-outline' && (
              <RomanticHeart variant="outline" className={`${item.size} text-[#d65f92]`} />
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

interface HeartBurstProps {
  burstKey: number;
  variant?: 'classic' | 'spicy';
}

const BURST_PARTICLES = [
  { x: -64, y: -58, scale: 0.9, rotate: -25, delay: 0 },
  { x: -34, y: -84, scale: 1.15, rotate: -12, delay: 0.04 },
  { x: 0, y: -96, scale: 1.25, rotate: 4, delay: 0.02 },
  { x: 36, y: -82, scale: 1.05, rotate: 16, delay: 0.06 },
  { x: 66, y: -56, scale: 0.85, rotate: 28, delay: 0.03 },
  { x: -48, y: -30, scale: 0.75, rotate: -18, delay: 0.08 },
  { x: 50, y: -28, scale: 0.8, rotate: 20, delay: 0.07 },
  { x: -16, y: -56, scale: 0.9, rotate: -6, delay: 0.09 },
  { x: 18, y: -62, scale: 0.95, rotate: 11, delay: 0.05 },
];

/**
 * Jemná oslavná animace rozlétajících se srdíček po uplatnění kuponu.
 */
export const HeartBurst: React.FC<HeartBurstProps> = ({ burstKey, variant = 'classic' }) => {
  if (burstKey === 0) return null;

  return (
    <div
      key={burstKey}
      className="pointer-events-none absolute inset-x-0 bottom-10 flex items-center justify-center z-30"
      aria-hidden="true"
    >
      {BURST_PARTICLES.map((p, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, x: 0, y: 0, scale: 0.25, rotate: 0 }}
          animate={{
            opacity: [0, 1, 1, 0],
            x: p.x,
            y: p.y,
            scale: [0.3, p.scale, p.scale * 0.85],
            rotate: p.rotate,
          }}
          transition={{
            duration: 1.15,
            delay: p.delay,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute"
        >
          <RomanticHeart
            variant={variant === 'spicy' ? (idx % 2 === 0 ? 'gold' : 'rose') : idx % 2 === 0 ? 'rose' : 'blush'}
            className="w-5 h-5 drop-shadow-sm"
          />
        </motion.div>
      ))}
    </div>
  );
};
