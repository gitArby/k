import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MailOpen, RotateCcw } from 'lucide-react';
import { LETTER_CONTENT } from '../data';
import { LilyBloom, LilyCornerSprig, RomanticHeart } from './BotanicalMotifs';

type EnvelopeStage = 'closed' | 'opening' | 'open';

export const LoveLetterSection: React.FC = () => {
  const [stage, setStage] = useState<EnvelopeStage>('closed');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleOpen = () => {
    if (stage !== 'closed') return;
    setStage('opening');
    timerRef.current = window.setTimeout(() => {
      setStage('open');
    }, 620);
  };

  const handleClose = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setStage('closed');
  };

  return (
    <section id="dopis" className="relative z-10 px-4 py-10 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-4xl">
        {/* Hlavička sekce */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="text-center mb-10 sm:mb-12"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#b83b72]">
            <RomanticHeart variant="rose" className="w-3 h-3" />
            {LETTER_CONTENT.eyebrow}
            <RomanticHeart variant="rose" className="w-3 h-3" />
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#43192b]">
            {LETTER_CONTENT.title}
          </h2>
        </motion.div>

        <AnimatePresence mode="wait">
          {stage !== 'open' ? (
            /* =====================================================
               RŮŽOVO-BÍLÁ OBÁLKA S LILIEMI, OTEVÍRACÍ CHLOPNÍ A PEČETÍ
               ===================================================== */
            <motion.div
              key="envelope-closed"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -18, scale: 0.96 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto max-w-lg pt-6"
              style={{ perspective: 1200 }}
            >
              <motion.button
                type="button"
                onClick={handleOpen}
                whileHover={stage === 'closed' ? { y: -6, scale: 1.015 } : undefined}
                whileTap={stage === 'closed' ? { scale: 0.985 } : undefined}
                aria-label="Otevřít obálku s dopisem"
                className="group relative block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d6457f] rounded-3xl"
              >
                <div className="relative aspect-[16/11] w-full rounded-3xl border border-[#efc2d5] bg-gradient-to-br from-[#ffffff] via-[#fff5f9] to-[#fce5ef] shadow-[0_24px_60px_-18px_rgba(170,48,98,0.28)]">
                  {/* Vysouvající se lístek papíru uvnitř obálky během otevírání */}
                  <motion.div
                    initial={{ y: 12, opacity: 0 }}
                    animate={
                      stage === 'opening'
                        ? { y: -62, opacity: 1 }
                        : { y: 12, opacity: 0 }
                    }
                    transition={{ delay: 0.14, duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                    className="pointer-events-none absolute inset-x-7 top-5 bottom-8 z-10 flex flex-col items-center justify-start rounded-2xl border border-[#f2cadb] bg-[#fffdfd] pt-5 shadow-md"
                    aria-hidden="true"
                  >
                    <LilyBloom variant="pink" className="h-8 w-8 opacity-85" />
                    <p className="mt-2 font-serif italic text-base text-[#8c2350]">
                      {LETTER_CONTENT.salutation}
                    </p>
                  </motion.div>

                  {/* Tělo a spodní kapsa obálky */}
                  <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-3xl">
                    {/* Jemné lilie v rozích obálky */}
                    <div className="absolute -bottom-2 -left-2 opacity-75">
                      <LilyBloom variant="white" className="h-20 w-20 sm:h-24 sm:w-24 -rotate-12" />
                    </div>
                    <div className="absolute -bottom-2 -right-2 opacity-75">
                      <LilyBloom variant="pink" className="h-20 w-20 sm:h-24 sm:w-24 rotate-12" />
                    </div>

                    <svg
                      viewBox="0 0 480 330"
                      fill="none"
                      preserveAspectRatio="none"
                      className="h-full w-full"
                      aria-hidden="true"
                    >
                      <path d="M0 0 L240 175 L0 330 Z" fill="#fff7fa" fillOpacity="0.62" />
                      <path d="M480 0 L240 175 L480 330 Z" fill="#fdeef4" fillOpacity="0.68" />
                      <path
                        d="M0 330 L215 162 C230 150 250 150 265 162 L480 330 Z"
                        fill="#ffffff"
                        fillOpacity="0.92"
                        stroke="#f1c5d8"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </div>

                  {/* Horní otevírací chlopeň v 3D perspektivě */}
                  <motion.div
                    initial={{ rotateX: 0 }}
                    animate={stage === 'opening' ? { rotateX: -168 } : { rotateX: 0 }}
                    transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
                    style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
                    className={`pointer-events-none absolute inset-x-0 top-0 h-[58%] overflow-hidden rounded-t-3xl ${
                      stage === 'opening' ? 'z-0' : 'z-30'
                    }`}
                    aria-hidden="true"
                  >
                    <svg
                      viewBox="0 0 480 192"
                      fill="none"
                      preserveAspectRatio="none"
                      className="h-full w-full drop-shadow-xs"
                    >
                      <defs>
                        <linearGradient id="envelopeFlapGrad" x1="240" y1="0" x2="240" y2="192" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stopColor="#fff9fb" />
                          <stop offset="100%" stopColor="#fbe0ec" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0 0 L224 176 C234 184 246 184 256 176 L480 0 Z"
                        fill="url(#envelopeFlapGrad)"
                        stroke="#ebb6cd"
                        strokeWidth="1.5"
                      />
                    </svg>
                    <div className="absolute -top-2 -left-2 opacity-65">
                      <LilyBloom variant="white" className="h-16 w-16 sm:h-20 sm:w-20 -rotate-12" />
                    </div>
                  </motion.div>

                  {/* Vosková pečeť ve tvaru srdíčka a popisek */}
                  <motion.div
                    animate={
                      stage === 'opening'
                        ? { opacity: 0, scale: 0.72 }
                        : { opacity: 1, scale: 1 }
                    }
                    transition={{ duration: 0.28 }}
                    className="absolute inset-0 z-40 flex flex-col items-center justify-center"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.06, 1] }}
                      transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                      className="relative flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#de4d87] via-[#bf2561] to-[#8f1444] shadow-[0_10px_24px_rgba(161,28,80,0.42),inset_0_2px_4px_rgba(255,214,230,0.55)] ring-4 ring-[#f7c9dc]/65 transition-transform duration-300 group-hover:scale-110"
                    >
                      <RomanticHeart variant="white" className="h-8 w-8 sm:h-10 sm:w-10 drop-shadow-sm" />
                    </motion.div>

                    <div className="mt-5 sm:mt-6 text-center">
                      <p className="font-serif italic text-2xl sm:text-3xl font-medium text-[#541d34]">
                        {LETTER_CONTENT.envelopeTo}
                      </p>
                      <span className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1 text-xs font-medium text-[#a33363] shadow-xs">
                        <MailOpen className="h-3.5 w-3.5" />
                        {LETTER_CONTENT.envelopeHint}
                      </span>
                    </div>
                  </motion.div>
                </div>
              </motion.button>
            </motion.div>
          ) : (
            /* =====================================================
               OTEVŘENÝ DOPIS VYSUNUTÝ Z OBÁLKY
               ===================================================== */
            <motion.div
              key="letter-opened"
              initial={{ opacity: 0, y: 56, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 36, scale: 0.95 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto max-w-2xl"
            >
              <div className="letter-paper relative overflow-hidden rounded-[2rem] border border-[#f0c5d8] px-6 py-10 sm:px-12 sm:py-14 shadow-[0_26px_70px_-20px_rgba(163,46,94,0.26)]">
                {/* Jemné rohové lilie na dopisním papíru */}
                <LilyCornerSprig
                  position="top-left"
                  className="absolute -top-4 -left-4 opacity-55 scale-75 sm:scale-90 origin-top-left"
                />
                <LilyCornerSprig
                  position="bottom-right"
                  className="absolute -bottom-4 -right-4 opacity-50 scale-75 sm:scale-90 origin-bottom-right"
                />

                {/* Horní ozdoba dopisu */}
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="flex items-center gap-2.5">
                    <RomanticHeart variant="blush" className="h-4 w-4 -rotate-12" />
                    <LilyBloom variant="pink" className="h-11 w-11" />
                    <RomanticHeart variant="blush" className="h-4 w-4 rotate-12" />
                  </div>
                  <p className="mt-2 text-xs font-medium uppercase tracking-[0.22em] text-[#a54c72]">
                    {LETTER_CONTENT.dateLabel}
                  </p>
                </div>

                {/* Text dopisu elegantním patkovým fontem */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.16, duration: 0.6 }}
                  className="relative z-10 mt-8 font-serif text-[#441b2c]"
                >
                  <p className="text-2xl sm:text-3xl italic font-semibold text-[#8c2350]">
                    {LETTER_CONTENT.salutation}
                  </p>

                  <div className="mt-6 space-y-5 text-lg sm:text-[21px] leading-[1.78] text-[#4c2233]">
                    {LETTER_CONTENT.paragraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>

                  {/* Podpis */}
                  <div className="mt-10 border-t border-[#f3d1df] pt-6 text-right">
                    <p className="text-lg sm:text-xl italic text-[#7c3d57]">
                      {LETTER_CONTENT.closing}
                    </p>
                    <p className="mt-1 text-3xl sm:text-4xl italic font-semibold text-[#a7245b]">
                      {LETTER_CONTENT.signature}
                    </p>
                  </div>
                </motion.div>

                {/* Tlačítko pro opětovné zavření do obálky */}
                <div className="relative z-10 mt-8 flex justify-center">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="cursor-pointer inline-flex items-center gap-2 rounded-full border border-[#edc2d5] bg-white/85 px-4 py-2 text-xs font-medium text-[#983c64] transition-colors hover:bg-[#fceaf2]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>{LETTER_CONTENT.closeButton}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
