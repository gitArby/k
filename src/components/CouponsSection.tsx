import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Crown,
  Film,
  Flame,
  Heart,
  Moon,
  RotateCcw,
  Sparkles,
  Utensils,
} from 'lucide-react';
import {
  CLASSIC_COUPONS,
  COUPONS_SECTION_CONTENT,
  SPICY_COUPONS,
  type ClassicCouponIcon,
  type SpicyCouponIcon,
} from '../data';
import {
  HeartBurst,
  LilyBloom,
  LilyCornerSprig,
  RomanticHeart,
} from './BotanicalMotifs';

const STORAGE_KEY = 'tynka-vyroci-redeemed-coupons-v1';

function readRedeemedFromStorage(): string[] {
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

function renderClassicIcon(icon: ClassicCouponIcon) {
  switch (icon) {
    case 'film':
      return <Film className="h-5 w-5" />;
    case 'utensils':
      return <Utensils className="h-5 w-5" />;
    case 'crown':
      return <Crown className="h-5 w-5" />;
  }
}

function renderSpicyIcon(icon: SpicyCouponIcon) {
  switch (icon) {
    case 'flame':
      return <Flame className="h-5 w-5" />;
    case 'sparkles':
      return <Sparkles className="h-5 w-5" />;
    case 'moon':
      return <Moon className="h-5 w-5" />;
    case 'heart':
      return <Heart className="h-5 w-5" />;
  }
}

export const CouponsSection: React.FC = () => {
  const [redeemedIds, setRedeemedIds] = useState<string[]>(() => readRedeemedFromStorage());
  const [burstKeys, setBurstKeys] = useState<Record<string, number>>({});
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(redeemedIds));
    } catch {
      // Ignorovat v případě omezeného localStorage
    }
  }, [redeemedIds]);

  const redeemCoupon = (id: string) => {
    if (redeemedIds.includes(id)) return;
    setRedeemedIds((prev) => [...prev, id]);
    setBurstKeys((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    setConfirmReset(false);
  };

  const resetAllCoupons = () => {
    setRedeemedIds([]);
    setBurstKeys({});
    setConfirmReset(false);
  };

  return (
    <section id="kupony" className="relative z-10 px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-6xl">
        {/* Hlavní nadpis sekce kuponů */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#b83b72]">
            <RomanticHeart variant="rose" className="w-3 h-3" />
            {COUPONS_SECTION_CONTENT.eyebrow}
            <RomanticHeart variant="rose" className="w-3 h-3" />
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#43192b]">
            {COUPONS_SECTION_CONTENT.title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-[#744056]">
            {COUPONS_SECTION_CONTENT.subtitle}
          </p>
        </motion.div>

        {/* ============================================================
            KATEGORIE 1: KLASICKÉ KUPONY (jemný růžovo-bílý design)
           ============================================================ */}
        <div>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <LilyBloom variant="pink" className="h-9 w-9 shrink-0" />
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#4a1c30]">
                  {COUPONS_SECTION_CONTENT.classicHeading}
                </h3>
                <p className="text-xs sm:text-sm text-[#8a4f68]">
                  {COUPONS_SECTION_CONTENT.classicBadge}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {CLASSIC_COUPONS.map((coupon, index) => {
              const isRedeemed = redeemedIds.includes(coupon.id);

              return (
                <motion.article
                  key={coupon.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: index * 0.08 }}
                  className="relative"
                >
                  {/* Oslavný efekt srdíček po uplatnění (není oříznut kartou) */}
                  <HeartBurst burstKey={burstKeys[coupon.id] ?? 0} variant="classic" />

                  <div
                    className={`relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border transition-all duration-300 ${
                      isRedeemed
                        ? 'border-[#ecc8d7] bg-[#fff5f9]/85 opacity-85'
                        : 'border-[#f1bfd4] bg-white/92 shadow-[0_14px_34px_-12px_rgba(182,54,107,0.18)] hover:-translate-y-1 hover:shadow-[0_20px_40px_-12px_rgba(182,54,107,0.26)]'
                    }`}
                  >
                    {/* Jemný vodoznak lilie */}
                    <div className="pointer-events-none absolute -top-2 -right-2 opacity-30">
                      <LilyBloom variant="white" className="h-24 w-24 translate-x-4 -translate-y-4" />
                    </div>

                    {/* Horní část kuponu */}
                    <div className="relative p-6 pb-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#fde4ef] to-[#f9cade] text-[#b8326a] shadow-inner">
                          {renderClassicIcon(coupon.icon)}
                        </span>
                        <span className="rounded-full border border-[#f2c8da] bg-[#fff7fa] px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#a8426d]">
                          {coupon.code}
                        </span>
                      </div>

                      <h4 className="mt-5 font-serif text-2xl font-semibold text-[#43192b] leading-snug">
                        {coupon.title}
                      </h4>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#c5477e]">
                        {coupon.subtitle}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#6f3e53]">
                        {coupon.description}
                      </p>
                    </div>

                    {/* Perforovaný okraj voucheru s čistými půlkruhovými výřezy */}
                    <div className="relative flex items-center py-2" aria-hidden="true">
                      <span className="absolute -left-3 h-6 w-6 rounded-full border border-[#f1bfd4] bg-[#fff5f9]" />
                      <div className="mx-5 flex-1 border-t-2 border-dashed border-[#f0bdd3]" />
                      <span className="absolute -right-3 h-6 w-6 rounded-full border border-[#f1bfd4] bg-[#fff5f9]" />
                    </div>

                    {/* Spodní ústřižek s tlačítkem */}
                    <div className="p-6 pt-4">
                      {isRedeemed ? (
                        <div className="flex w-full items-center justify-center gap-2 rounded-2xl border border-[#e7b5cb] bg-[#fceaf2] px-4 py-3 text-sm font-semibold text-[#9a315e]">
                          <Check className="h-4 w-4 stroke-[2.5]" />
                          <span>{COUPONS_SECTION_CONTENT.redeemedLabel}</span>
                          <RomanticHeart variant="rose" className="h-3.5 w-3.5" />
                        </div>
                      ) : (
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => redeemCoupon(coupon.id)}
                          className="cursor-pointer flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#d84882] via-[#e46598] to-[#cf3976] px-4 py-3 text-sm font-semibold text-white shadow-md shadow-[#cf3976]/25 transition-all hover:brightness-105"
                        >
                          <RomanticHeart variant="white" className="h-4 w-4" />
                          <span>{COUPONS_SECTION_CONTENT.redeemButton}</span>
                        </motion.button>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* ============================================================
            KATEGORIE 2: SPICY KUPONY "FOR MOMMY"
            Hluboká vínová / tmavě růžová / luxusní zlaté detaily
           ============================================================ */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="relative mt-14 sm:mt-20 overflow-hidden rounded-[2rem] border border-[#dfba78]/35 bg-gradient-to-br from-[#2a0916] via-[#3c0f22] to-[#19050d] px-5 py-10 sm:px-10 sm:py-14 shadow-[0_28px_70px_-20px_rgba(45,7,23,0.65)]"
        >
          {/* Jemná luxusní záře na pozadí */}
          <div
            className="pointer-events-none absolute -top-24 left-1/2 h-72 w-96 -translate-x-1/2 rounded-full bg-[#b8255f]/25 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 right-10 h-64 w-80 rounded-full bg-[#d8a75a]/15 blur-3xl"
            aria-hidden="true"
          />

          {/* Zlaté lilie v rozích */}
          <LilyCornerSprig
            position="top-left"
            variant="gold"
            className="absolute -top-3 -left-3 opacity-55"
          />
          <LilyCornerSprig
            position="top-right"
            variant="gold"
            className="absolute -top-3 -right-3 opacity-55"
          />

          {/* Hlavička Spicy sekce */}
          <div className="relative z-10 text-center mb-9 sm:mb-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e3c07d]/45 bg-[#4a1228]/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.26em] text-[#f3d8a3] shadow-sm backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#ecc67e]" />
              <span>{COUPONS_SECTION_CONTENT.spicyBadge}</span>
              <Sparkles className="h-3.5 w-3.5 text-[#ecc67e]" />
            </span>

            <h3 className="mt-4 font-serif text-3xl sm:text-5xl font-semibold text-[#fff4e6] tracking-tight">
              {COUPONS_SECTION_CONTENT.spicyHeading}
            </h3>
            <p className="mx-auto mt-2.5 max-w-lg font-serif italic text-base sm:text-lg text-[#e7bfd0]">
              {COUPONS_SECTION_CONTENT.spicySubtitle}
            </p>
          </div>

          {/* 4 Spicy vouchery */}
          <div className="relative z-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SPICY_COUPONS.map((coupon, index) => {
              const isRedeemed = redeemedIds.includes(coupon.id);

              return (
                <motion.article
                  key={coupon.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: index * 0.08 }}
                  className="relative"
                >
                  {/* Zlaté a vínové srdíčkové konfety po uplatnění */}
                  <HeartBurst burstKey={burstKeys[coupon.id] ?? 0} variant="spicy" />

                  <div
                    className={`relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border backdrop-blur-md transition-all duration-300 ${
                      isRedeemed
                        ? 'border-[#d6af6c]/25 bg-[#200712]/70 opacity-80'
                        : 'border-[#e0ba78]/38 bg-gradient-to-br from-[#3a0f22]/90 to-[#220713]/92 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.55)] hover:-translate-y-1 hover:border-[#f2d397]/60'
                    }`}
                  >
                    {/* Jemný zlatý vodoznak lilie */}
                    <div className="pointer-events-none absolute -top-2 -right-2 opacity-20">
                      <LilyBloom variant="gold" className="h-24 w-24 translate-x-4 -translate-y-4" />
                    </div>

                    <div className="relative p-6 pb-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#e3c07d]/35 bg-gradient-to-br from-[#641937] to-[#3f0e22] text-[#f3d59c] shadow-inner">
                          {renderSpicyIcon(coupon.icon)}
                        </span>
                        <span className="rounded-full border border-[#e3c07d]/35 bg-[#2b0917]/80 px-3 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#e8c687]">
                          {coupon.code}
                        </span>
                      </div>

                      <h4 className="mt-5 font-serif text-2xl sm:text-[26px] font-semibold text-[#fff5e8] leading-snug">
                        {coupon.title}
                      </h4>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#e6bd78]">
                        {coupon.subtitle}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#e6c5d3]">
                        {coupon.description}
                      </p>
                    </div>

                    {/* Zlatý perforovaný okraj voucheru */}
                    <div className="relative flex items-center py-2" aria-hidden="true">
                      <span className="absolute -left-3 h-6 w-6 rounded-full border border-[#e0ba78]/35 bg-[#2b0917]" />
                      <div className="mx-5 flex-1 border-t border-dashed border-[#e2be7d]/45" />
                      <span className="absolute -right-3 h-6 w-6 rounded-full border border-[#e0ba78]/35 bg-[#2b0917]" />
                    </div>

                    <div className="p-6 pt-4">
                      {isRedeemed ? (
                        <div className="flex w-full items-center justify-center gap-2 rounded-2xl border border-[#e2be7d]/40 bg-[#4c152b]/70 px-4 py-3 text-sm font-semibold text-[#f4d79e]">
                          <Check className="h-4 w-4 stroke-[2.5]" />
                          <span>{COUPONS_SECTION_CONTENT.redeemedLabel}</span>
                          <RomanticHeart variant="gold" className="h-3.5 w-3.5" />
                        </div>
                      ) : (
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => redeemCoupon(coupon.id)}
                          className="cursor-pointer flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#d8aa5b] via-[#efd196] to-[#c99547] px-4 py-3 text-sm font-semibold text-[#2d0917] shadow-lg shadow-black/30 transition-all hover:brightness-105"
                        >
                          <Flame className="h-4 w-4 text-[#7b153c]" />
                          <span>{COUPONS_SECTION_CONTENT.redeemButton}</span>
                        </motion.button>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </motion.div>

        {/* Nenápadné tlačítko pro případný reset všech kuponů */}
        <div className="mt-8 flex flex-col items-center justify-center">
          {!confirmReset ? (
            <button
              type="button"
              disabled={redeemedIds.length === 0}
              onClick={() => setConfirmReset(true)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition-colors ${
                redeemedIds.length === 0
                  ? 'cursor-default text-[#b88da0]/60'
                  : 'cursor-pointer text-[#9e627c] hover:bg-[#fceaf2] hover:text-[#7c294f]'
              }`}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{COUPONS_SECTION_CONTENT.resetButton}</span>
            </button>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-2 rounded-full border border-[#efc4d7] bg-white/90 px-4 py-2 text-xs text-[#6a344c] shadow-sm">
              <span>{COUPONS_SECTION_CONTENT.resetConfirm}</span>
              <button
                type="button"
                onClick={resetAllCoupons}
                className="cursor-pointer rounded-full bg-[#c93674] px-3 py-1 font-semibold text-white hover:bg-[#b02b63]"
              >
                Ano, obnovit
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="cursor-pointer rounded-full px-2.5 py-1 text-[#8a516a] hover:bg-[#fceaf2]"
              >
                Zrušit
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
