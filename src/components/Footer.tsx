import React from 'react';
import { FOOTER_CONTENT } from '../data';
import { LilyBloom, LilyDivider, RomanticHeart } from './BotanicalMotifs';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 px-4 pt-4 pb-24 sm:pb-20 text-center">
      <LilyDivider className="mb-8 sm:mb-10" />

      <div className="mx-auto flex max-w-md flex-col items-center gap-3">
        <div className="flex items-center gap-2.5">
          <LilyBloom variant="white" className="h-9 w-9 -rotate-12" />
          <RomanticHeart variant="rose" className="h-5 w-5" />
          <LilyBloom variant="white" className="h-9 w-9 rotate-12" />
        </div>

        <p className="font-serif text-xl sm:text-2xl font-medium text-[#541f35]">
          {FOOTER_CONTENT.text}
        </p>
        <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#9a5c76]">
          {FOOTER_CONTENT.subtext}
        </p>
      </div>
    </footer>
  );
};
