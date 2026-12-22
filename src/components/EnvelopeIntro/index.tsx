import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import {
  AlpanaMandala,
  BrassDiya,
  LotusMotif,
  OrnateCorner,
  ShankhaIcon,
  ToporMotif,
  WeddingBell,
} from '../CulturalMotifs';
import { ThreeBackdrop } from '../ThreeBackdrop';

interface EnvelopeIntroProps {
  onOpenComplete: () => void;
  onFirstInteract: () => void;
}

type Stage = 'welcome' | 'parting' | 'patra' | 'fading';

interface SparkleRay {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  color: string;
}

/** Lush traditional Bengali Marigold, Jasmine & Mango-leaf Toran across the top */
const BengaliToran: React.FC = () => {
  const swags = [0, 180, 360, 540, 720, 900, 1080];
  return (
    <svg
      viewBox="0 0 1260 116"
      preserveAspectRatio="xMidYMin slice"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none h-20 w-full sm:h-24 md:h-28"
    >
      {/* Top golden rod & mango leaf band */}
      <rect x="0" y="0" width="1260" height="10" fill="url(#toranGold)" />
      {Array.from({ length: 28 }, (_, i) => {
        const cx = 22 + i * 45;
        return (
          <path
            key={`leaf-${i}`}
            d={`M${cx} 6 C${cx - 10} 26 ${cx - 8} 44 ${cx} 54 C${cx + 8} 44 ${cx + 10} 26 ${cx} 6 Z`}
            fill={i % 2 === 0 ? '#24522A' : '#2E6633'}
            stroke="#DFB660"
            strokeWidth="0.6"
            opacity="0.92"
          />
        );
      })}

      {/* Rich marigold & jasmine curved swags */}
      {swags.map((ox, sIdx) => (
        <g key={`swag-${sIdx}`}>
          <path
            d={`M${ox} 14 Q${ox + 90} 92 ${ox + 180} 14`}
            stroke="#E8B960"
            strokeWidth="1.5"
            opacity="0.7"
          />
          {[14, 38, 64, 90, 116, 142, 166].map((dx, i) => {
            const x = ox + dx;
            const t = dx / 180;
            const y = (1 - t) * (1 - t) * 14 + 2 * (1 - t) * t * 92 + t * t * 14;
            const isCenter = i === 3;
            const isJasmine = i === 2 || i === 4;
            const isSaffron = i === 1 || i === 5;
            const outerColor = isJasmine
              ? '#FFF8E8'
              : isSaffron
              ? '#F2A922'
              : '#E56D1B';
            const innerColor = isJasmine
              ? '#E6CA8A'
              : isSaffron
              ? '#C95E0E'
              : '#9C1C1C';
            return (
              <g key={`blossom-${sIdx}-${i}`}>
                <circle
                  cx={x}
                  cy={y}
                  r={isCenter ? 13 : isJasmine ? 8.5 : 10.5}
                  fill={outerColor}
                  filter="drop-shadow(0 3px 5px rgba(0,0,0,0.45))"
                />
                <circle
                  cx={x}
                  cy={y}
                  r={isCenter ? 8 : 5}
                  fill={innerColor}
                  opacity="0.78"
                />
                <circle cx={x} cy={y} r={isCenter ? 3 : 2} fill="#FFF4D0" />
                {isCenter && (
                  <g>
                    <line
                      x1={x}
                      y1={y + 13}
                      x2={x}
                      y2={y + 38}
                      stroke="#EED9A5"
                      strokeWidth="1.5"
                    />
                    <circle cx={x} cy={y + 26} r="5.5" fill="#9E1624" />
                    <circle cx={x} cy={y + 40} r="4.5" fill="#F2C864" />
                    <circle cx={x} cy={y + 48} r="2.2" fill="#FFF8E8" />
                  </g>
                )}
              </g>
            );
          })}
        </g>
      ))}
      <defs>
        <linearGradient id="toranGold" x1="0" y1="0" x2="1260" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8A611C" />
          <stop offset="25%" stopColor="#F2D893" />
          <stop offset="50%" stopColor="#C69B46" />
          <stop offset="75%" stopColor="#F7E5B4" />
          <stop offset="100%" stopColor="#8A611C" />
        </linearGradient>
      </defs>
    </svg>
  );
};

/** Woven Banarasi pleated silk drape framing each side of the wedding entrance */
const BanarasiDrape: React.FC<{ side: 'left' | 'right'; parted: boolean }> = ({
  side,
  parted,
}) => {
  const isLeft = side === 'left';
  return (
    <motion.div
      initial={{ x: '0%' }}
      animate={{ x: parted ? (isLeft ? '-115%' : '115%') : '0%' }}
      transition={{ duration: 1.55, ease: [0.76, 0, 0.24, 1] }}
      style={{
        background: isLeft
          ? 'linear-gradient(90deg, #4b0711 0%, #861425 22%, #590b17 44%, #911728 66%, #4e0813 86%, #2b0309 100%)'
          : 'linear-gradient(270deg, #4b0711 0%, #861425 22%, #590b17 44%, #911728 66%, #4e0813 86%, #2b0309 100%)',
        boxShadow: isLeft
          ? '18px 0 60px rgba(0,0,0,0.65)'
          : '-18px 0 60px rgba(0,0,0,0.65)',
      }}
      className={`pointer-events-none absolute inset-y-0 z-20 ${
        isLeft
          ? 'left-0 w-[9%] border-r-2 border-gold-300/80 sm:w-[14%] sm:border-r-[3px] lg:w-[17%]'
          : 'right-0 w-[9%] border-l-2 border-gold-300/80 sm:w-[14%] sm:border-l-[3px] lg:w-[17%]'
      }`}
      aria-hidden="true"
    >
      {/* Subtle woven golden Banarasi border strip */}
      <div
        className={`absolute inset-y-0 w-3 opacity-85 ${isLeft ? 'right-1.5' : 'left-1.5'}`}
        style={{
          background:
            'repeating-linear-gradient(180deg, #DFB660 0px, #DFB660 6px, #8A611C 6px, #8A611C 10px, #FFF0C4 10px, #FFF0C4 13px, #7A1424 13px, #7A1424 20px)',
        }}
      />
      {/* Soft vertical silk highlights */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            'repeating-linear-gradient(90deg, rgba(255,244,210,0.16) 0px, transparent 18px, rgba(0,0,0,0.35) 38px)',
        }}
      />
      {/* Golden zari waist tassel tieback */}
      <div
        className={`absolute top-[56%] h-4 w-[112%] -translate-y-1/2 rounded-full border border-gold-100/80 bg-gradient-to-b from-gold-200 via-gold-400 to-gold-600 shadow-lg ${
          isLeft ? '-right-2' : '-left-2'
        }`}
      />
    </motion.div>
  );
};

export const EnvelopeIntro: React.FC<EnvelopeIntroProps> = ({
  onOpenComplete,
  onFirstInteract,
}) => {
  const [stage, setStage] = useState<Stage>('welcome');
  const timersRef = useRef<number[]>([]);

  const sparkles = useMemo<SparkleRay[]>(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        x: ((i * 37) % 100),
        y: 12 + ((i * 29) % 76),
        size: 3 + (i % 4) * 2,
        delay: (i % 6) * 0.08,
        color: i % 3 === 0 ? '#FFF7E0' : i % 3 === 1 ? '#F2C96B' : '#E98D2B',
      })),
    []
  );

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const enterMainSite = useCallback(() => {
    clearTimers();
    onFirstInteract();
    setStage('fading');
    timersRef.current.push(window.setTimeout(() => onOpenComplete(), 680));
  }, [clearTimers, onFirstInteract, onOpenComplete]);

  const triggerOpen = useCallback(() => {
    if (stage !== 'welcome') return;
    onFirstInteract();
    setStage('parting');

    timersRef.current.push(window.setTimeout(() => setStage('patra'), 950));
    timersRef.current.push(window.setTimeout(() => enterMainSite(), 8200));
  }, [enterMainSite, onFirstInteract, stage]);

  const handleSkip = useCallback(() => {
    onFirstInteract();
    enterMainSite();
  }, [enterMainSite, onFirstInteract]);

  const drapesParted = stage !== 'welcome';
  const showPatra = stage === 'patra' || stage === 'fading';

  return (
    <AnimatePresence>
      <motion.div
        key="bengali-royal-curtain-intro"
        initial={{ opacity: 1 }}
        animate={{ opacity: stage === 'fading' ? 0 : 1, scale: stage === 'fading' ? 1.03 : 1 }}
        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-50 h-[100dvh] w-full overflow-hidden bg-[#1b0306]"
      >
        {/* ═══ FULL-BLEED ROYAL BENGALI WEDDING HERO PHOTOGRAPH (LIVE ON FRAME 1!) ═══ */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <motion.img
            src={weddingConfig.hero.image}
            alt={weddingConfig.hero.alt}
            fetchPriority="high"
            decoding="async"
            initial={{ scale: 1.08 }}
            animate={{
              scale: drapesParted ? 1.13 : 1.03,
              filter: showPatra ? 'brightness(0.45) blur(3px)' : 'brightness(0.68) saturate(1.14)',
            }}
            transition={{ duration: 1.9, ease: [0.16, 1, 0.3, 1] }}
            className="h-full w-full object-cover object-[center_20%]"
          />

          {/* Warm Festive Saffron-Gold & Crimson Lighting Overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(255,212,128,0.18) 0%, rgba(101,13,27,0.48) 56%, rgba(26,3,7,0.9) 100%)',
            }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#1f0308] via-[#2b050b]/70 to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* 3D WebGL Floating Marigold / Rose Petals & Golden Dust */}
        <ThreeBackdrop intensity="intro" />

        {/* Subtle Glowing Central Alpana Halo Framing the Couple */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-gold-200/[0.15]"
          aria-hidden="true"
        >
          <AlpanaMandala className="h-[520px] w-[520px] animate-slow-spin sm:h-[700px] sm:w-[700px]" />
        </div>

        {/* Ornate Golden Palace Arch Border Framing the Inner Window */}
        <div
          className="pointer-events-none absolute inset-x-3 bottom-3 top-3 z-10 rounded-t-[150px] rounded-b-[22px] border border-gold-300/45 shadow-[inset_0_0_50px_rgba(232,190,104,0.12)] sm:inset-x-[15%] sm:bottom-5 sm:top-5 sm:rounded-t-[260px] sm:rounded-b-[28px] lg:inset-x-[18%]"
          aria-hidden="true"
        />

        {/* Pleated Royal Crimson & Gold Banarasi Silk Drapes (Left & Right) */}
        <BanarasiDrape side="left" parted={drapesParted} />
        <BanarasiDrape side="right" parted={drapesParted} />

        {/* Lush Traditional Bengali Marigold, Jasmine & Mango-Leaf Toran Across the Top */}
        <motion.div
          animate={{ y: showPatra ? -140 : 0, opacity: showPatra ? 0.25 : 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-x-0 top-0 z-30"
        >
          <BengaliToran />
        </motion.div>

        {/* Swaying Antique Brass Temple Bells Beneath Toran (Visible on Mobile too!) */}
        <div
          className="pointer-events-none absolute left-2.5 top-12 z-30 text-gold-200/85 sm:left-[18%] sm:top-14 md:top-20 lg:left-[20%]"
          aria-hidden="true"
        >
          <WeddingBell className="h-14 w-9 animate-bell-sway sm:h-20 sm:w-12" />
        </div>
        <div
          className="pointer-events-none absolute right-2.5 top-12 z-30 text-gold-200/85 sm:right-[18%] sm:top-14 md:top-20 lg:right-[20%]"
          aria-hidden="true"
        >
          <WeddingBell className="h-14 w-9 animate-bell-sway sm:h-20 sm:w-12" />
        </div>

        {/* Top Chrome Bar: Audio Badge & Skip Intro */}
        <div
          className="pointer-events-none absolute inset-x-0 top-3 z-50 flex items-center justify-between px-3.5 sm:top-5 sm:px-7"
          style={{ paddingTop: 'env(safe-area-inset-top)' }}
        >
          <span className="hidden items-center gap-2 rounded-full border border-gold-200/50 bg-maroon-950/75 px-3.5 py-1 font-sans text-[10px] uppercase tracking-[0.2em] text-gold-100 backdrop-blur-md md:inline-flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-300" />
            With Wedding Music
          </span>
          <span className="md:hidden" />
          <button
            type="button"
            onClick={handleSkip}
            className="pointer-events-auto min-h-[36px] rounded-full border border-gold-200/65 bg-maroon-950/80 px-4 py-1.5 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-gold-100 backdrop-blur-md transition hover:border-gold-100 hover:bg-gold-400 hover:text-maroon-950 sm:text-[11px]"
          >
            Skip Intro
          </button>
        </div>

        {/* Golden Sparkle Shimmer Wave During Curtain Parting */}
        {stage === 'parting' && (
          <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden" aria-hidden="true">
            {sparkles.map((s) => (
              <motion.span
                key={s.id}
                initial={{ opacity: 0, scale: 0.2, y: 12 }}
                animate={{ opacity: [0, 1, 0], scale: [0.3, 1.3, 0.2], y: -28 }}
                transition={{ duration: 1.15, delay: s.delay, ease: 'easeOut' }}
                className="absolute block rounded-full shadow-[0_0_16px_rgba(255,244,210,0.95)]"
                style={{
                  left: `${s.x}%`,
                  top: `${s.y}%`,
                  width: s.size,
                  height: s.size,
                  backgroundColor: s.color,
                }}
              />
            ))}
          </div>
        )}

        {/* ═══ FRAME 1 CENTERPIECE: INSTANT BENGALI ROYAL WEDDING SPLENDOR ═══ */}
        <AnimatePresence>
          {stage === 'welcome' && (
            <motion.div
              key="festive-welcome-frame"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.06 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 z-40 flex flex-col items-center justify-between px-5 pt-16 text-center sm:px-6 sm:pt-28"
              style={{
                paddingBottom: 'max(1.25rem, env(safe-area-inset-bottom))',
              }}
            >
              {/* Top Invocation */}
              <div className="flex flex-col items-center">
                <div className="mb-1.5 flex items-center gap-2.5 text-gold-100 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] sm:mb-2 sm:gap-3">
                  <ShankhaIcon className="h-5 w-5 sm:h-7 sm:w-7" />
                  <span className="font-bengali text-[11px] tracking-[0.22em] sm:text-sm sm:tracking-[0.26em]">
                    ॥ প্রজাপতয়ে নমঃ ॥
                  </span>
                  <ShankhaIcon className="h-5 w-5 -scale-x-100 sm:h-7 sm:w-7" />
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-200/70 bg-maroon-950/75 px-3.5 py-1 font-bengali text-[10.5px] text-gold-100 shadow-lg backdrop-blur-md sm:px-4 sm:text-xs">
                  {weddingConfig.site.hostBadgeBengali}
                </span>

                <h1 className="text-gold-foil animate-gold-shimmer mt-2 font-bengali text-[2.3rem] font-bold leading-tight tracking-wide drop-shadow-[0_6px_26px_rgba(0,0,0,0.92)] sm:mt-3 sm:text-6xl md:text-[4.25rem]">
                  {weddingConfig.site.taglineBengali}
                </h1>
              </div>

              {/* Lower Hero Card Strip: Names + Date + Grand Glowing CTA + Flanking Diyas */}
              <div className="flex w-full max-w-[350px] flex-col items-center rounded-3xl border border-gold-300/45 bg-maroon-950/72 px-4 py-4 shadow-[0_24px_70px_rgba(0,0,0,0.75)] backdrop-blur-md sm:max-w-2xl sm:px-10 sm:py-7">
                <div className="mb-1.5 flex items-center gap-2.5 text-gold-200 sm:mb-2 sm:gap-3">
                  <span className="h-px w-8 bg-gold-300/65 sm:w-16" />
                  <LotusMotif className="h-5 w-9 sm:h-6 sm:w-11" />
                  <span className="h-px w-8 bg-gold-300/65 sm:w-16" />
                </div>

                <p className="font-bengali text-[11px] leading-snug text-gold-100/95 sm:text-sm">
                  {weddingConfig.invitationText.openingLine1} ·{' '}
                  {weddingConfig.invitationText.openingLine2}
                </p>

                <p className="mt-1.5 flex flex-col items-center font-display text-[1.95rem] font-semibold leading-tight tracking-wide text-ivory drop-shadow-[0_4px_18px_rgba(0,0,0,0.75)] sm:mt-2 sm:flex-row sm:justify-center sm:gap-3 sm:text-5xl">
                  <span>{weddingConfig.groom.name.split(' ')[0]}</span>
                  <span className="my-0.5 font-serif text-2xl italic leading-none text-gold-300 sm:my-0 sm:text-4xl">
                    &amp;
                  </span>
                  <span>{weddingConfig.bride.name.split(' ')[0]}</span>
                </p>

                <p className="mt-1 font-sans text-[10px] uppercase tracking-[0.18em] text-gold-200/95 sm:mt-1.5 sm:text-xs sm:tracking-[0.24em]">
                  Friday, 29 January 2027 · শুভ বিবাহ
                </p>
                <p className="mt-0.5 font-serif text-xs italic text-cream/85 sm:hidden">
                  {weddingConfig.wedding.weddingVenue}
                </p>

                <div className="mt-4 flex w-full items-center justify-center gap-2.5 sm:mt-5 sm:gap-7">
                  <BrassDiya className="h-7 w-7 shrink-0 text-gold-200 sm:h-10 sm:w-10" />
                  <motion.button
                    type="button"
                    onClick={triggerOpen}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.96 }}
                    className="group relative inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full border-2 border-gold-100 bg-gradient-to-r from-[#b8862d] via-[#f2d68d] to-[#b8862d] px-4 py-3 font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-maroon-950 shadow-[0_14px_40px_rgba(0,0,0,0.7),0_0_32px_rgba(242,214,141,0.5)] transition hover:from-[#f2d68d] hover:via-[#fff6dc] hover:to-[#f2d68d] sm:flex-none sm:px-9 sm:text-xs sm:tracking-[0.24em]"
                  >
                    <Sparkles className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:rotate-12 sm:h-4 sm:w-4" />
                    <span className="truncate">আমন্ত্রণ খুলুন · Open</span>
                  </motion.button>
                  <BrassDiya className="h-7 w-7 shrink-0 text-gold-200 sm:h-10 sm:w-10" />
                </div>

                <p className="mt-2.5 font-serif text-[11px] italic text-cream/80 sm:mt-3 sm:text-xs">
                  Tap to open with wedding music
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ═══ UNOBSTRUCTED FORMAL BENGALI PATRA AFTER DRAPES PART ═══ */}
        <AnimatePresence>
          {showPatra && (
            <motion.div
              key="patra-after-curtain"
              initial={{ opacity: 0, scale: 0.84, y: 28 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.06 }}
              transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 z-40 flex flex-col items-center justify-center px-4 py-10 sm:px-5 sm:py-12"
              style={{
                paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))',
              }}
            >
              <div className="ivory-parchment relative max-h-[74dvh] w-full max-w-[560px] overflow-y-auto rounded-[22px] border-2 border-gold-400 p-5 text-center text-espresso shadow-[0_36px_110px_rgba(0,0,0,0.9),0_0_55px_rgba(232,190,104,0.38)] sm:rounded-[26px] sm:p-10">
                <div className="pointer-events-none absolute inset-2.5 rounded-[18px] border border-maroon-700/35" />
                <OrnateCorner className="pointer-events-none absolute left-3.5 top-3.5 h-8 w-8 text-gold-600/85 sm:h-10 sm:w-10" />
                <OrnateCorner className="pointer-events-none absolute right-3.5 top-3.5 h-8 w-8 rotate-90 text-gold-600/85 sm:h-10 sm:w-10" />
                <OrnateCorner className="pointer-events-none absolute bottom-3.5 left-3.5 h-8 w-8 -rotate-90 text-gold-600/85 sm:h-10 sm:w-10" />
                <OrnateCorner className="pointer-events-none absolute bottom-3.5 right-3.5 h-8 w-8 rotate-180 text-gold-600/85 sm:h-10 sm:w-10" />

                <div className="relative z-10 flex flex-col items-center">
                  <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-maroon-700/30 bg-maroon-700/10 px-4 py-1 font-bengali text-[11px] font-semibold text-maroon-700">
                    {weddingConfig.site.hostBadgeBengali}
                  </span>

                  <ToporMotif className="my-1.5 h-10 w-8 text-maroon-700" />
                  <h2 className="font-bengali text-2xl font-bold text-maroon-700 sm:text-3xl">
                    {weddingConfig.site.heroHeadingBengali}
                  </h2>

                  <div className="my-3 flex items-center gap-3">
                    <span className="h-px w-12 bg-gold-500/75" />
                    <LotusMotif className="h-5 w-9 text-maroon-700/85" />
                    <span className="h-px w-12 bg-gold-500/75" />
                  </div>

                  <p className="max-w-md font-bengali text-xs leading-[1.88] text-espresso/90 sm:text-sm">
                    আগামী{' '}
                    <strong className="text-maroon-700">১৪ ই মাঘ, ১৪৩৩ (২৯ শে জানুয়ারী, ২০২৭)</strong>{' '}
                    শুক্রবার{' '}
                    <strong className="text-maroon-700">{weddingConfig.groom.fatherBengali}</strong>{' '}
                    ও <strong className="text-maroon-700">{weddingConfig.groom.motherBengali}</strong>
                    -এর পুত্র{' '}
                    <strong className="text-maroon-700">{weddingConfig.groom.bengaliName}</strong>
                    -এর সহিত{' '}
                    <strong className="text-maroon-700">{weddingConfig.bride.fatherBengali}</strong>{' '}
                    ও <strong className="text-maroon-700">{weddingConfig.bride.motherBengali}</strong>
                    -এর কন্যা{' '}
                    <strong className="text-maroon-700">{weddingConfig.bride.bengaliName}</strong>
                    -এর শুভ বিবাহ অনুষ্ঠিত হইতে চলিয়াছে।
                  </p>

                  <p className="mt-4 flex flex-col items-center font-display text-2xl font-bold leading-tight tracking-wide text-espresso sm:flex-row sm:justify-center sm:gap-2 sm:text-3xl">
                    <span>{weddingConfig.groom.name.split(' ')[0]}</span>
                    <span className="my-0.5 font-serif text-lg italic leading-none text-maroon-700 sm:my-0 sm:text-2xl">
                      &amp;
                    </span>
                    <span>{weddingConfig.bride.name.split(' ')[0]}</span>
                  </p>

                  <div className="mt-4 h-px w-36 bg-gold-500/60" />

                  <p className="mt-3 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-espresso/80">
                    Friday, 29 January 2027
                  </p>
                  <p className="mt-0.5 font-serif text-sm italic text-maroon-700">
                    বিবাহ বাসর: {weddingConfig.wedding.weddingVenue}
                  </p>
                </div>
              </div>

              <motion.button
                type="button"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.5 }}
                onClick={enterMainSite}
                className="group mt-7 inline-flex items-center gap-2.5 rounded-full border-2 border-gold-100 bg-gradient-to-r from-[#b8862d] via-[#f2d68d] to-[#b8862d] px-9 py-3.5 font-sans text-xs font-bold uppercase tracking-[0.26em] text-maroon-950 shadow-[0_14px_45px_rgba(0,0,0,0.75),0_0_32px_rgba(242,214,141,0.48)] transition duration-300 hover:scale-105 hover:from-[#f2d68d] hover:via-[#fff6dc] hover:to-[#f2d68d]"
              >
                Open Full Invitation
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
};
