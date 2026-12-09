import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { FOOTER_CONTENT, KISS_SHOWER_CONTENT } from '../data';
import { LilyBloom, LilyDivider, RomanticHeart } from './BotanicalMotifs';

interface FooterProps {
  onSendKiss: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSendKiss }) => {
  return (
    <footer className="relative z-10 px-4 pt-4 pb-24 sm:pb-20 text-center">
      <LilyDivider className="mb-8 sm:mb-10" />

      <div className="mx-auto flex max-w-md flex-col items-center gap-3">
        <motion.button
          type="button"
          onClick={onSendKiss}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="cursor-pointer mb-2 inline-flex items-center gap-2 rounded-full border border-[#efb9d0] bg-white/85 px-4 py-2 text-xs font-semibold text-[#a83164] shadow-xs backdrop-blur-sm transition-colors hover:bg-[#fceaf2]"
        >
          <RomanticHeart variant="rose" className="h-3.5 w-3.5" />
          <span>{KISS_SHOWER_CONTENT.footerButtonLabel}</span>
          <Sparkles className="h-3.5 w-3.5" />
        </motion.button>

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
