import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';
import { ANNIVERSARY_START, HERO_CONTENT, KISS_SHOWER_CONTENT } from '../data';
import { LilyBloom, LilyCornerSprig, RomanticHeart } from './BotanicalMotifs';

interface HeroSectionProps {
  onSendKiss: () => void;
  kissCount: number;
}

interface ElapsedTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateElapsed(): ElapsedTime {
  const start = new Date(
    ANNIVERSARY_START.year,
    ANNIVERSARY_START.month - 1,
    ANNIVERSARY_START.day,
    ANNIVERSARY_START.hour,
    ANNIVERSARY_START.minute,
    ANNIVERSARY_START.second
  ).getTime();

  const diffMs = Math.max(0, Date.now() - start);
  const totalSeconds = Math.floor(diffMs / 1000);

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds };
}

function czechPlural(value: number, one: string, few: string, many: string): string {
  if (value === 1) return one;
  if (value >= 2 && value <= 4) return few;
  return many;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSendKiss, kissCount }) => {
  const [elapsed, setElapsed] = useState<ElapsedTime>(() => calculateElapsed());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setElapsed(calculateElapsed());
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  const units = [
    {
      value: String(elapsed.days),
      label: czechPlural(elapsed.days, 'den', 'dny', 'dní'),
    },
    {
      value: String(elapsed.hours).padStart(2, '0'),
      label: czechPlural(elapsed.hours, 'hodina', 'hodiny', 'hodin'),
    },
    {
      value: String(elapsed.minutes).padStart(2, '0'),
      label: czechPlural(elapsed.minutes, 'minuta', 'minuty', 'minut'),
    },
    {
      value: String(elapsed.seconds).padStart(2, '0'),
      label: czechPlural(elapsed.seconds, 'sekunda', 'sekundy', 'sekund'),
    },
  ];

  return (
    <header className="relative overflow-hidden pt-16 pb-14 sm:pt-24 sm:pb-20 px-4 sm:px-6">
      {/* Rohové lilie a srdíčka */}
      <LilyCornerSprig
        position="top-left"
        className="absolute -top-3 -left-3 sm:top-0 sm:left-0 opacity-85"
      />
      <LilyCornerSprig
        position="top-right"
        className="absolute -top-3 -right-3 sm:top-0 sm:right-0 opacity-85"
      />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        {/* Horní růžový štítek */}
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 rounded-full border border-[#efb7ce]/60 bg-white/80 px-4 py-1.5 text-xs sm:text-sm font-medium tracking-wide text-[#9f2b5e] shadow-sm backdrop-blur-md"
        >
          <RomanticHeart variant="rose" className="w-3.5 h-3.5" />
          <span>{HERO_CONTENT.badge}</span>
          <RomanticHeart variant="rose" className="w-3.5 h-3.5" />
        </motion.div>

        {/* Koruna lilie nad nadpisem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.12, duration: 0.7 }}
          className="mt-6 flex items-center justify-center gap-3"
        >
          <RomanticHeart variant="blush" className="w-4 h-4 -rotate-12" />
          <LilyBloom variant="white" className="w-14 h-14 sm:w-16 sm:h-16 drop-shadow-sm animate-gentle-sway" />
          <RomanticHeart variant="blush" className="w-4 h-4 rotate-12" />
        </motion.div>

        {/* Hlavní romantický nadpis obklopený liliemi a srdíčky */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-2 flex items-center justify-center gap-2 sm:gap-5"
        >
          <LilyBloom
            variant="pink"
            className="hidden sm:block w-12 h-12 md:w-14 md:h-14 -rotate-12 shrink-0 opacity-90"
          />
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-[#43192b] leading-[1.08]">
            {HERO_CONTENT.title}
          </h1>
          <LilyBloom
            variant="pink"
            className="hidden sm:block w-12 h-12 md:w-14 md:h-14 rotate-12 shrink-0 opacity-90"
          />
        </motion.div>

        {/* Milý podnadpis */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.34, duration: 0.8 }}
          className="mx-auto mt-5 max-w-xl text-sm sm:text-base md:text-lg leading-relaxed text-[#6b394e]"
        >
          {HERO_CONTENT.subtitle}
        </motion.p>

        {/* Živé počítadlo */}
        <motion.section
          aria-label="Živé počítadlo času spolu"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.48, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 sm:mt-12"
        >
          <div className="mb-4 flex items-center justify-center gap-2 text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-[#a33868]">
            <span className="h-px w-6 sm:w-10 bg-[#e69bbb]/70" />
            <span>{HERO_CONTENT.counterTitle}</span>
            <span className="h-px w-6 sm:w-10 bg-[#e69bbb]/70" />
          </div>

          <div className="mx-auto grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {units.map((unit) => (
              <div
                key={unit.label}
                className="glass-rose relative overflow-hidden rounded-2xl px-4 py-5 sm:py-6 text-center transition-transform duration-300 hover:-translate-y-1"
              >
                {/* Jemné srdíčko v rohu kartičky */}
                <RomanticHeart
                  variant="blush"
                  className="pointer-events-none absolute top-2.5 right-2.5 w-3.5 h-3.5 opacity-65"
                />
                <div className="font-serif text-4xl sm:text-5xl font-semibold tabular-nums text-[#a6265d] leading-none">
                  {unit.value}
                </div>
                <div className="mt-2 text-xs sm:text-[13px] font-medium tracking-wider uppercase text-[#7f4760]">
                  {unit.label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 inline-flex items-center gap-2 text-xs sm:text-sm text-[#8d526b]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e35d96] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#c93674]" />
            </span>
            <span>{HERO_CONTENT.counterLiveLabel}</span>
          </div>

          {/* Tlačítko Poslat pusu + déšť lilií a srdíček */}
          <div className="mt-7 flex flex-col items-center gap-2">
            <motion.button
              type="button"
              onClick={onSendKiss}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="group cursor-pointer inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#d84882] via-[#e6699b] to-[#cf3976] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(207,57,118,0.5)] ring-4 ring-white/75 transition-all hover:brightness-105 focus-visible:outline-none focus-visible:ring-[#c7417b]"
            >
              <RomanticHeart
                variant="white"
                className="h-4 w-4 transition-transform duration-300 group-hover:scale-125"
              />
              <span>{KISS_SHOWER_CONTENT.buttonLabel}</span>
              <Sparkles className="h-4 w-4 opacity-90" />
            </motion.button>

            {kissCount > 0 && (
              <motion.span
                key={kissCount}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs font-medium text-[#9f3d68]"
              >
                {KISS_SHOWER_CONTENT.counterLabel}: {kissCount} 💋
              </motion.span>
            )}
          </div>
        </motion.section>

        {/* Plynulý odkaz níže na galerii */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75, duration: 0.8 }}
          className="mt-10 sm:mt-14"
        >
          <a
            href="#galerie"
            className="inline-flex flex-col items-center gap-1.5 text-xs font-medium tracking-widest uppercase text-[#9c4c6e] transition-colors hover:text-[#c7417b]"
          >
            <span>{HERO_CONTENT.scrollCue}</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="h-4 w-4" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </header>
  );
};
