import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { AUDIO_CONFIG } from '../data';

export const AudioPlayer: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const unlockAttemptedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [needsInteraction, setNeedsInteraction] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.55;

    const handlePlay = () => {
      setIsPlaying(true);
      setNeedsInteraction(false);
    };

    const handlePause = () => {
      setIsPlaying(false);
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    const removeUnlockListeners = () => {
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
    };

    const handleFirstInteraction = (event: Event) => {
      if (unlockAttemptedRef.current) return;

      // Pokud uživatelka klikla přímo na ovládání přehrávače, necháme to na jeho tlačítku
      if (containerRef.current && event.target instanceof Node && containerRef.current.contains(event.target)) {
        unlockAttemptedRef.current = true;
        removeUnlockListeners();
        return;
      }

      unlockAttemptedRef.current = true;
      removeUnlockListeners();

      if (audio.paused) {
        audio
          .play()
          .then(() => {
            setIsPlaying(true);
            setNeedsInteraction(false);
          })
          .catch(() => {
            // Prohlížeč přesto zablokoval (např. touchstart bez click) – zkusíme ještě jednou při příštím kliknutí
            unlockAttemptedRef.current = false;
            window.addEventListener('click', handleFirstInteraction, { once: true });
          });
      }
    };

    // Pokus o okamžité spuštění po načtení stránky
    const tryAutoplay = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
        setNeedsInteraction(false);
      } catch {
        // Autoplay byl zablokován prohlížečem -> čekáme na první kliknutí / dotyk kdekoliv
        setIsPlaying(false);
        setNeedsInteraction(true);
        window.addEventListener('click', handleFirstInteraction, { passive: true });
        window.addEventListener('touchstart', handleFirstInteraction, { passive: true });
      }
    };

    void tryAutoplay();

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      removeUnlockListeners();
    };
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    unlockAttemptedRef.current = true;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
        setNeedsInteraction(false);
      } catch {
        setNeedsInteraction(true);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextMuted = !audio.muted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const showPrompt = !isPlaying && needsInteraction;

  return (
    <div
      ref={containerRef}
      data-audio-player="true"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2"
    >
      <audio ref={audioRef} src={AUDIO_CONFIG.src} loop preload="auto" playsInline />

      {/* Jemné pulzující upozornění, pokud hudba ještě nehraje */}
      <AnimatePresence>
        {showPrompt && (
          <motion.button
            type="button"
            onClick={togglePlay}
            initial={{ opacity: 0, y: 10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.94 }}
            transition={{ duration: 0.35 }}
            className="cursor-pointer rounded-full bg-gradient-to-r from-[#d6457f] to-[#ec7aa8] px-3.5 py-1.5 text-xs font-medium text-white shadow-lg shadow-[#c7417b]/25 ring-2 ring-white/80 animate-pulse"
          >
            {AUDIO_CONFIG.tapPrompt}
          </motion.button>
        )}
      </AnimatePresence>

      {/* Estetický růžovo-bílý mini-přehrávač */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.5 }}
        className="glass-rose flex items-center gap-2.5 sm:gap-3 rounded-full pl-2 pr-3 py-2 shadow-[0_12px_32px_-8px_rgba(182,54,107,0.28)]"
      >
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pozastavit hudbu' : 'Přehrát hudbu'}
          className="cursor-pointer flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#e76c9f] to-[#be2d69] text-white shadow-md shadow-[#c7417b]/30 transition-transform duration-200 hover:scale-105 active:scale-95"
        >
          {isPlaying ? <Pause className="h-4 w-4 fill-current" /> : <Play className="h-4 w-4 fill-current translate-x-0.5" />}
        </button>

        <div className="flex flex-col min-w-0 pr-1">
          <div className="flex items-center gap-1.5">
            <Music className="h-3 w-3 shrink-0 text-[#c7417b]" />
            <span className="truncate text-xs sm:text-[13px] font-semibold text-[#471b2e]">
              {AUDIO_CONFIG.title}
            </span>
          </div>
          <span className="truncate text-[10px] sm:text-[11px] text-[#8e576f]">
            {AUDIO_CONFIG.artist}
          </span>
        </div>

        {/* Animovaná hudební vlnka */}
        <div
          className="flex h-5 items-end gap-[3px] px-1"
          aria-hidden="true"
        >
          {[
            { speed: '0.75s', delay: '0s', height: 'h-3.5' },
            { speed: '0.95s', delay: '0.15s', height: 'h-4' },
            { speed: '0.68s', delay: '0.3s', height: 'h-3' },
            { speed: '0.88s', delay: '0.1s', height: 'h-4' },
          ].map((bar, idx) => (
            <span
              key={idx}
              style={
                {
                  '--eq-speed': bar.speed,
                  '--eq-delay': bar.delay,
                } as React.CSSProperties
              }
              className={`w-[3px] rounded-full bg-gradient-to-t from-[#c7417b] to-[#f29ac0] transition-all duration-300 ${
                isPlaying && !isMuted ? `${bar.height} animate-eq-bar` : 'h-1.5 opacity-45'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? 'Zapnout zvuk' : 'Ztlumit hudbu'}
          className="cursor-pointer flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#9c3563] transition-colors hover:bg-[#fce6ef] active:scale-95"
        >
          {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
      </motion.div>
    </div>
  );
};
