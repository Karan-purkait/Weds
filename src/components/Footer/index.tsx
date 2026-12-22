import React from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../../config/weddingConfig';
import { AlpanaMandala, BrassDiya, LotusMotif, MarigoldGarland } from '../CulturalMotifs';

export const Footer: React.FC = () => {
  return (
    <footer
      className="relative overflow-hidden border-t border-gold-400/30 px-4 pt-16 text-center sm:px-8 sm:pt-28"
      style={{
        paddingBottom: 'max(6.5rem, calc(5.5rem + env(safe-area-inset-bottom)))',
        background:
          'radial-gradient(circle at 50% 0%, #520a16 0%, #260409 55%, #120104 100%)',
      }}
    >
      {/* Animated rotating Alpana closing centerpiece */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-gold-400/[0.08]"
        aria-hidden="true"
      >
        <AlpanaMandala className="h-[520px] w-[520px] animate-slow-spin" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl">
        <div className="mb-10 opacity-75">
          <MarigoldGarland className="mx-auto h-9 max-w-lg" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9 }}
        >
          <div className="mb-6 flex items-center justify-center gap-4 text-gold-300">
            <BrassDiya className="h-9 w-9" />
            <LotusMotif className="h-8 w-14" />
            <BrassDiya className="h-9 w-9" />
          </div>

          <h2 className="text-gold-foil font-bengali text-2xl font-semibold leading-relaxed sm:text-4xl">
            আপনাদের সপরিবারে উপস্থিতি ও আশীর্বাদ একান্ত কাম্য।
          </h2>
          <p className="mt-3 font-display text-xl italic text-cream/90 sm:text-2xl">
            We eagerly await your gracious presence to bless our son and his bride.
          </p>

          <div className="gold-rule mx-auto my-8 w-44" />

          <p className="flex flex-col items-center justify-center font-display text-[1.95rem] font-semibold leading-tight tracking-wide text-ivory sm:flex-row sm:gap-3 sm:text-4xl">
            <span>{weddingConfig.groom.name}</span>
            <span className="my-1 text-xl leading-none text-rose-400 sm:my-0 sm:text-2xl" aria-label="and">
              ❤️
            </span>
            <span>{weddingConfig.bride.name}</span>
          </p>

          <p className="mt-4 font-serif text-base italic text-gold-200/85 sm:text-lg">
            পত্রদ্বারা নিমন্ত্রণের ত্রুটি মার্জনীয়।
          </p>

          {/* Reception / Preetibhoj Nimontron moved here as requested (31 January 2027) */}
          <div className="mx-auto mt-6 max-w-xl rounded-2xl border border-gold-400/35 bg-maroon-950/60 px-5 py-5 backdrop-blur-sm sm:px-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-gold-300/55 bg-maroon-900/75 px-5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-300" />
              <span className="text-gold-foil font-bengali text-base font-semibold tracking-wider sm:text-lg">
                সাদর আমন্ত্রণ · প্রীতিভোজ
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-gold-300" />
            </div>
            <p className="mt-3 font-bengali text-xs leading-[1.9] text-cream/90 sm:text-sm">
              {weddingConfig.invitationText.openingLine2}, {weddingConfig.invitationText.openingLead}{' '}
              <strong className="text-gold-200">{weddingConfig.groom.bengaliName}</strong>{' '}
              {weddingConfig.invitationText.openingMid}{' '}
              <strong className="text-gold-200">{weddingConfig.bride.bengaliName}</strong>
              {weddingConfig.invitationText.openingEnd}
            </p>
            <p className="mt-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-gold-200">
              {weddingConfig.wedding.displayDate} ({weddingConfig.wedding.displayDateBengali})
            </p>
            <p className="mt-1 font-serif text-sm italic text-cream/85">
              {weddingConfig.wedding.venue}, {weddingConfig.wedding.address}
            </p>
          </div>

          <p className="mt-6 font-bengali text-sm font-medium text-gold-100">
            বিনীত: {weddingConfig.contact.invitedByBengali}
          </p>
          <p className="mt-0.5 font-bengali text-xs text-gold-200/85">
            {weddingConfig.groom.fatherBengali} ও {weddingConfig.groom.motherBengali}
          </p>
          <p className="mt-1 font-sans text-xs uppercase tracking-[0.26em] text-cream/60">
            {weddingConfig.contact.familyContactLabel}
          </p>

          <p className="mt-8 font-sans text-[11px] tracking-wider text-cream/45">
            Reception (প্রীতিভোজ): {weddingConfig.wedding.displayDate} · {weddingConfig.wedding.venue}, Haripal, Hooghly
          </p>

          <p className="mt-4 font-sans text-[10px] tracking-[0.2em] text-gold-300/45">
            Crafted with love by <span className="font-medium text-gold-200/65">Karan Purkait</span>
          </p>
        </motion.div>
      </div>
    </footer>
  );
};
