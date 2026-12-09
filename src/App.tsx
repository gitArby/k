import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AudioPlayer } from './components/AudioPlayer';
import { FloatingAmbientMotifs, LilyDivider } from './components/BotanicalMotifs';
import { BucketListSection } from './components/BucketListSection';
import { CouponsSection } from './components/CouponsSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { KissShowerOverlay, type KissWave } from './components/KissShowerOverlay';
import { LoveLetterSection } from './components/LoveLetterSection';
import { PhotoGallery } from './components/PhotoGallery';
import { KISS_SHOWER_CONTENT } from './data';

const KISS_COUNT_KEY = 'tynka-vyroci-kiss-count-v1';

function readKissCount(): number {
  try {
    const raw = window.localStorage.getItem(KISS_COUNT_KEY);
    const parsed = raw ? Number.parseInt(raw, 10) : 0;
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

export const App: React.FC = () => {
  const [kissCount, setKissCount] = useState<number>(() => readKissCount());
  const [waves, setWaves] = useState<KissWave[]>([]);
  const [activeToast, setActiveToast] = useState<KissWave | null>(null);
  const kissCountRef = useRef(kissCount);
  const waveIdRef = useRef(0);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    kissCountRef.current = kissCount;
  }, [kissCount]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleSendKiss = useCallback(() => {
    waveIdRef.current += 1;
    const id = waveIdRef.current;
    const nextCount = kissCountRef.current + 1;
    kissCountRef.current = nextCount;

    setKissCount(nextCount);
    try {
      window.localStorage.setItem(KISS_COUNT_KEY, String(nextCount));
    } catch {
      // Ignorovat při omezeném localStorage
    }

    const message =
      KISS_SHOWER_CONTENT.messages[(nextCount - 1) % KISS_SHOWER_CONTENT.messages.length];
    const wave: KissWave = { id, message };

    setWaves((current) => [...current.slice(-3), wave]);
    setActiveToast(wave);

    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setActiveToast(null);
    }, 3200);
  }, []);

  const handleWaveComplete = useCallback((id: number) => {
    setWaves((current) => current.filter((w) => w.id !== id));
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* Jemné plující lilie a srdíčka na pozadí */}
      <FloatingAmbientMotifs />

      {/* Déšť lilií, okvětních lístků a srdíček po kliknutí na Poslat pusu */}
      <KissShowerOverlay
        waves={waves}
        activeToast={activeToast}
        onWaveComplete={handleWaveComplete}
      />

      {/* Hlavní obsah */}
      <main className="relative z-10">
        <HeroSection onSendKiss={handleSendKiss} kissCount={kissCount} />

        <LilyDivider />

        <PhotoGallery />

        <LilyDivider />

        <BucketListSection />

        <LilyDivider />

        <CouponsSection />

        <LilyDivider />

        <LoveLetterSection />
      </main>

      <Footer onSendKiss={handleSendKiss} />

      {/* Fixní hudební mini-přehrávač v pravém dolním rohu */}
      <AudioPlayer />
    </div>
  );
};

export default App;
