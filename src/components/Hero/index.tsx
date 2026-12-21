import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import { BrassDiya, LotusMotif, WeddingBell } from '../CulturalMotifs';

export const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.15]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  const [mouseShift, setMouseShift] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const px = (e.clientX / window.innerWidth - 0.5) * 2;
    const py = (e.clientY / window.innerHeight - 0.5) * 2;
    setMouseShift({ x: px * 10, y: py * 8 });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden bg-maroon-950"
    >
      {/* Parallax Background Couple Photograph */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0"
      >
        <motion.img
          src={weddingConfig.hero.image}
          alt={weddingConfig.hero.alt}
          animate={{ x: -mouseShift.x, y: -mouseShift.y }}
          transition={{ type: 'spring', stiffness: 45, damping: 20 }}
          className="h-full w-full object-cover object-[center_22%] brightness-[0.68] contrast-[1.06] saturate-[1.08]"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
      </motion.div>

      {/* Cinematic Lighting & Royal Vignette Overlays */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(198,161,91,0.12) 0%, rgba(29,3,7,0.45) 54%, rgba(18,2,5,0.92) 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-48 bg-gradient-to-t from-maroon-950 via-maroon-950/70 to-transparent"
        aria-hidden="true"
      />

      {/* Subtle Hanging Wedding Bells on Top Corners */}
      <div
        className="pointer-events-none absolute left-6 top-16 z-[3] hidden text-gold-300/65 md:block"
        aria-hidden="true"
      >
        <WeddingBell className="h-20 w-12 animate-bell-sway" />
      </div>
      <div
        className="pointer-events-none absolute right-6 top-16 z-[3] hidden text-gold-300/65 md:block"
        aria-hidden="true"
      >
        <WeddingBell className="h-20 w-12 animate-bell-sway" />
      </div>

      {/* Center Foreground Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-4xl px-4 pb-24 pt-24 text-center sm:px-8 sm:pb-20 sm:pt-28"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-3 flex flex-col items-center gap-2 sm:mb-4"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/45 bg-maroon-950/65 px-3.5 py-1 font-bengali text-[11px] tracking-wide text-gold-200 backdrop-blur-sm sm:px-4 sm:text-xs">
            {weddingConfig.site.hostBadgeBengali}
          </span>
          <div className="flex items-center justify-center gap-2.5 sm:gap-4">
            <BrassDiya className="h-6 w-6 shrink-0 text-gold-300 sm:h-7 sm:w-7" />
            <span className="font-bengali text-sm font-medium tracking-[0.12em] text-gold-200 sm:text-xl sm:tracking-[0.16em]">
              {weddingConfig.site.taglineBengali} · {weddingConfig.site.taglineSubBengali}
            </span>
            <BrassDiya className="h-6 w-6 shrink-0 text-gold-300 sm:h-7 sm:w-7" />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="text-gold-foil animate-gold-shimmer font-bengali text-[1.9rem] font-semibold leading-snug sm:text-5xl md:text-[3.45rem]"
        >
          {weddingConfig.site.heroHeadingBengali}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.22 }}
          className="mx-auto mt-2.5 max-w-2xl font-serif text-[15px] italic leading-relaxed text-gold-100/90 sm:mt-3 sm:text-xl"
        >
          {weddingConfig.site.heroSubtitleEnglish}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="my-4 flex items-center justify-center gap-3 sm:my-5 sm:gap-4"
        >
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold-300/80 sm:w-28" />
          <LotusMotif className="h-6 w-10 text-gold-200 sm:h-7 sm:w-12" />
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold-300/80 sm:w-28" />
        </motion.div>

        {/* Groom First, Bride Second (Invitation from the Groom's Family) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.38 }}
          className="space-y-0.5 sm:space-y-1"
        >
          <p className="font-display text-[2.05rem] font-semibold leading-tight tracking-wide text-ivory drop-shadow-[0_6px_22px_rgba(0,0,0,0.65)] sm:text-6xl md:text-[4.25rem]">
            {weddingConfig.groom.name}
          </p>
          <p className="font-serif text-2xl italic text-gold-300 sm:text-4xl">&amp;</p>
          <p className="font-display text-[2.05rem] font-semibold leading-tight tracking-wide text-ivory drop-shadow-[0_6px_22px_rgba(0,0,0,0.65)] sm:text-6xl md:text-[4.25rem]">
            {weddingConfig.bride.name}
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mx-auto mt-4 max-w-2xl font-bengali text-[13px] leading-[1.82] text-cream/90 sm:mt-5 sm:text-base"
        >
          {weddingConfig.invitationText.openingLine2}, {weddingConfig.invitationText.openingLead}{' '}
          <strong className="text-gold-200">{weddingConfig.groom.bengaliName}</strong>{' '}
          {weddingConfig.invitationText.openingMid}{' '}
          <strong className="text-gold-200">{weddingConfig.bride.bengaliName}</strong>
          {weddingConfig.invitationText.openingEnd}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.58 }}
          className="mx-auto mt-2.5 max-w-xl font-serif text-sm italic text-cream/85 sm:mt-3 sm:text-lg"
        >
          {weddingConfig.site.heroInviteLine}
        </motion.p>

        {/* Host Credit (Invited By) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.64 }}
          className="mt-3.5 font-bengali text-[12px] text-gold-200/95 sm:mt-4 sm:text-sm"
        >
          বিনীত: {weddingConfig.contact.invitedByBengali} · পশ্চিম গোপীনাথপুর, হরিপাল, হুগলী
        </motion.div>

        {/* Date & Venue Pills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.64 }}
          className="mt-6 inline-flex w-full max-w-sm flex-col items-center gap-2.5 rounded-2xl border border-gold-400/45 bg-maroon-950/65 px-5 py-3.5 backdrop-blur-md sm:mt-8 sm:w-auto sm:max-w-none sm:flex-row sm:gap-6 sm:rounded-full sm:px-8 sm:py-4"
        >
          <span className="inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.18em] text-gold-100 sm:text-xs sm:tracking-[0.22em]">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-gold-300" />
            {weddingConfig.wedding.displayDate}
          </span>
          <span className="hidden h-4 w-px bg-gold-400/40 sm:block" aria-hidden="true" />
          <span className="inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.18em] text-gold-100 sm:text-xs sm:tracking-[0.22em]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-300" />
            {weddingConfig.wedding.venue}
          </span>
        </motion.div>
      </motion.div>

      {/* Elegant Animated Scroll Indicator */}
      <a
        href="#couple"
        aria-label="Scroll down to couple introduction"
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-gold-200/80 transition hover:text-gold-100"
      >
        <span className="font-sans text-[10px] uppercase tracking-[0.32em]">Scroll</span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-gold-300/60 p-1.5">
          <span className="animate-scroll-dot h-2 w-1 rounded-full bg-gold-200" />
        </span>
      </a>
    </section>
  );
};
