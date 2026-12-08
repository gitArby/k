import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_CONTENT, PHOTOS } from '../data';
import { LilyBloom, RomanticHeart } from './BotanicalMotifs';

export const PhotoGallery: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + PHOTOS.length) % PHOTOS.length;
    });
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % PHOTOS.length;
    });
  }, []);

  // Ovládání klávesnicí (Esc, šipky doleva/doprava) + uzamčení scrollu při otevřeném Lightboxu
  useEffect(() => {
    if (activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        showPrev();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(delta) > 45) {
      if (delta > 0) {
        showPrev();
      } else {
        showNext();
      }
    }
  };

  const activePhoto = activeIndex !== null ? PHOTOS[activeIndex] : null;

  return (
    <section id="galerie" className="relative z-10 px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-6xl">
        {/* Hlavička sekce */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#b83b72]">
            <RomanticHeart variant="rose" className="w-3 h-3" />
            {GALLERY_CONTENT.eyebrow}
            <RomanticHeart variant="rose" className="w-3 h-3" />
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#43192b]">
            {GALLERY_CONTENT.title}
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm sm:text-base text-[#744056]">
            {GALLERY_CONTENT.subtitle}
          </p>
        </motion.div>

        {/* Polaroid mřížka (2 sloupce mobil, 3 tablet, 4 desktop) */}
        <div className="grid grid-cols-2 gap-5 sm:gap-7 md:grid-cols-3 lg:grid-cols-4 lg:gap-8">
          {PHOTOS.map((photo, index) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              initial={{ opacity: 0, y: 24, rotate: photo.rotation }}
              whileInView={{ opacity: 1, y: 0, rotate: photo.rotation }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: (index % 4) * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                rotate: 0,
                scale: 1.05,
                y: -6,
                transition: { type: 'spring', stiffness: 280, damping: 20 },
              }}
              whileTap={{
                rotate: 0,
                scale: 1.02,
              }}
              aria-label={`Otevřít fotografii ${index + 1} z ${PHOTOS.length}`}
              className="group relative cursor-pointer rounded-[4px] border border-[#f5dfe8] bg-white p-2 pb-9 sm:p-2.5 sm:pb-11 text-left polaroid-shadow hover:polaroid-shadow-hover hover:z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d6457f] transition-shadow duration-300"
            >
              <div className="aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-[#fdf1f6]">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>

              {/* Širší spodní okraj Polaroidky s malým srdíčkem */}
              <div className="absolute inset-x-0 bottom-0 flex h-9 sm:h-11 items-center justify-center">
                <RomanticHeart
                  variant={index % 2 === 0 ? 'rose' : 'blush'}
                  className="h-4 w-4 sm:h-[18px] sm:w-[18px] transition-transform duration-300 group-hover:scale-125"
                />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox na celou obrazovku */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Fotografie ${activeIndex + 1} z ${PHOTOS.length}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1c0811]/92 p-4 sm:p-8 backdrop-blur-md"
          >
            {/* Tlačítko zavřít */}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Zavřít náhled"
              className="cursor-pointer absolute top-4 right-4 sm:top-6 sm:right-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-all hover:bg-white/20 hover:scale-105"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Šipka doleva */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Předchozí fotografie"
              className="cursor-pointer absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-white/20 bg-white/12 text-white backdrop-blur-md transition-all hover:bg-white/25 hover:scale-105"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Zvětšená fotka */}
            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex flex-col items-center"
            >
              <div className="rounded-md bg-white p-2 pb-7 sm:p-3 sm:pb-9 shadow-2xl">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  className="max-h-[75vh] sm:max-h-[78vh] max-w-[84vw] sm:max-w-[78vw] rounded-[2px] object-contain"
                />
                <div className="absolute inset-x-0 bottom-1.5 sm:bottom-2 flex items-center justify-center gap-2 text-xs font-medium text-[#9f3d67]">
                  <LilyBloom variant="pink" className="h-4 w-4" />
                  <span>
                    {activeIndex + 1} / {PHOTOS.length}
                  </span>
                  <RomanticHeart variant="rose" className="h-3.5 w-3.5" />
                </div>
              </div>
            </motion.div>

            {/* Šipka doprava */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Další fotografie"
              className="cursor-pointer absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-white/20 bg-white/12 text-white backdrop-blur-md transition-all hover:bg-white/25 hover:scale-105"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
