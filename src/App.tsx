import React from 'react';
import { AudioPlayer } from './components/AudioPlayer';
import { FloatingAmbientMotifs, LilyDivider } from './components/BotanicalMotifs';
import { CouponsSection } from './components/CouponsSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LoveLetterSection } from './components/LoveLetterSection';
import { PhotoGallery } from './components/PhotoGallery';

export const App: React.FC = () => {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* Jemné plující lilie a srdíčka na pozadí */}
      <FloatingAmbientMotifs />

      {/* Hlavní obsah */}
      <main className="relative z-10">
        <HeroSection />

        <LilyDivider />

        <PhotoGallery />

        <LilyDivider />

        <CouponsSection />

        <LilyDivider />

        <LoveLetterSection />
      </main>

      <Footer />

      {/* Fixní hudební mini-přehrávač v pravém dolním rohu */}
      <AudioPlayer />
    </div>
  );
};

export default App;
