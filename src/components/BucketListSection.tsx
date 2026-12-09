import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Compass, Home, Plane } from 'lucide-react';
import { BUCKET_LIST_CONTENT, type BucketItemIcon } from '../data';
import { HeartBurst, LilyBloom, RomanticHeart } from './BotanicalMotifs';

const STORAGE_KEY = 'tynka-vyroci-bucket-list-v1';

function readDoneFromStorage(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.every((item) => typeof item === 'string')) {
      return parsed;
    }
    return [];
  } catch {
    return [];
  }
}

function renderBucketIcon(icon: BucketItemIcon) {
  switch (icon) {
    case 'plane':
      return <Plane className="h-5 w-5" />;
    case 'home':
      return <Home className="h-5 w-5" />;
    case 'compass':
      return <Compass className="h-5 w-5" />;
  }
}

export const BucketListSection: React.FC = () => {
  const [doneIds, setDoneIds] = useState<string[]>(() => readDoneFromStorage());
  const [burstKeys, setBurstKeys] = useState<Record<string, number>>({});

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(doneIds));
    } catch {
      // Ignorovat v případě omezeného localStorage
    }
  }, [doneIds]);

  const toggleItem = (id: string) => {
    setDoneIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      setBurstKeys((keys) => ({ ...keys, [id]: (keys[id] ?? 0) + 1 }));
      return [...prev, id];
    });
  };

  const completedCount = doneIds.length;
  const totalCount = BUCKET_LIST_CONTENT.items.length;

  return (
    <section id="bucket-list" className="relative z-10 px-4 py-6 sm:px-6 sm:py-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65 }}
        className="glass-rose relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] px-5 py-8 sm:px-9 sm:py-10"
      >
        {/* Jemné lilie v rozích malého bucket listu */}
        <div className="pointer-events-none absolute -top-4 -left-4 opacity-45" aria-hidden="true">
          <LilyBloom variant="white" className="h-20 w-20 -rotate-12" />
        </div>
        <div className="pointer-events-none absolute -bottom-4 -right-4 opacity-45" aria-hidden="true">
          <LilyBloom variant="pink" className="h-20 w-20 rotate-12" />
        </div>

        {/* Hlavička */}
        <div className="relative z-10 flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#b83b72]">
            <RomanticHeart variant="rose" className="w-3 h-3" />
            {BUCKET_LIST_CONTENT.eyebrow}
            <RomanticHeart variant="rose" className="w-3 h-3" />
          </span>

          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#43192b]">
            {BUCKET_LIST_CONTENT.title}
          </h2>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-2.5 text-sm text-[#744056]">
            <span>{BUCKET_LIST_CONTENT.subtitle}</span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#f2c5d8] bg-white/85 px-2.5 py-0.5 text-xs font-semibold text-[#a73264]">
              <RomanticHeart variant="rose" className="h-3 w-3" />
              {completedCount} / {totalCount}
            </span>
          </div>
        </div>

        {/* 3 kompaktní kartičky bucket listu */}
        <div className="relative z-10 mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {BUCKET_LIST_CONTENT.items.map((item, idx) => {
            const isDone = doneIds.includes(item.id);

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => toggleItem(item.id)}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                aria-pressed={isDone}
                className={`group relative flex cursor-pointer flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d6457f] ${
                  isDone
                    ? 'border-[#e6abc5] bg-[#fcecf3]/85 shadow-inner'
                    : 'border-[#f3cadd] bg-white/88 shadow-sm hover:border-[#e69cbd] hover:shadow-md'
                }`}
              >
                <HeartBurst burstKey={burstKeys[item.id] ?? 0} variant="classic" />

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl transition-colors duration-300 ${
                        isDone
                          ? 'bg-gradient-to-br from-[#dd4d88] to-[#b92964] text-white shadow-sm'
                          : 'bg-[#fde7f0] text-[#b8326a] group-hover:bg-[#fbd5e5]'
                      }`}
                    >
                      {isDone ? <Check className="h-5 w-5 stroke-[2.5]" /> : renderBucketIcon(item.icon)}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors ${
                        isDone
                          ? 'bg-white/90 text-[#a7295e]'
                          : 'bg-[#fff4f8] text-[#9b5b75]'
                      }`}
                    >
                      {isDone ? BUCKET_LIST_CONTENT.doneLabel : BUCKET_LIST_CONTENT.pendingLabel}
                    </span>
                  </div>

                  <h3
                    className={`mt-4 font-serif text-2xl font-semibold leading-snug transition-colors ${
                      isDone ? 'text-[#8c365c] line-through decoration-[#d8739e]/70' : 'text-[#43192b]'
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#744056]">
                    {item.note}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};
