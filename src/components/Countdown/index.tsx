import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { weddingConfig } from '../../config/weddingConfig';
import { useCountdown } from '../../hooks/useCountdown';
import { BrassDiya, LotusMotif, OrnateCorner, SectionHeader } from '../CulturalMotifs';

const pad2 = (n: number) => String(n).padStart(2, '0');

const TimeUnit: React.FC<{ value: number; label: string; bengali: string }> = ({
  value,
  label,
  bengali,
}) => (
  <div className="royal-frame relative flex flex-col items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-maroon-800/85 to-maroon-950/95 px-4 py-6 sm:rounded-3xl sm:px-6 sm:py-9">
    <OrnateCorner className="pointer-events-none absolute left-2 top-2 h-6 w-6 text-gold-400/50 sm:h-8 sm:w-8" />
    <OrnateCorner className="pointer-events-none absolute right-2 top-2 h-6 w-6 rotate-90 text-gold-400/50 sm:h-8 sm:w-8" />

    <div className="relative h-14 overflow-hidden sm:h-20">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 24, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="text-gold-foil block font-display text-4xl font-semibold tabular-nums leading-none sm:text-6xl"
        >
          {pad2(value)}
        </motion.span>
      </AnimatePresence>
    </div>

    <div className="my-2.5 h-px w-10 bg-gold-400/45 sm:w-14" />
    <span className="font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-gold-100 sm:text-xs">
      {label}
    </span>
    <span className="mt-0.5 font-bengali text-xs text-gold-300/80">{bengali}</span>
  </div>
);

export const Countdown: React.FC = () => {
  const { days, hours, minutes, seconds, isComplete } = useCountdown(
    weddingConfig.wedding.date,
    weddingConfig.wedding.time
  );

  return (
    <section
      id="countdown"
      className="relative overflow-hidden py-16 sm:py-24"
      style={{
        background:
          'linear-gradient(180deg, #180205 0%, #3d0811 50%, #1d0307 100%)',
      }}
    >
      <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
        <SectionHeader
          eyebrow="Asia/Kolkata · IST"
          bengaliTitle="প্রীতিভোজের শুভ অপেক্ষায়"
          englishTitle="Counting Down to the Reception"
          subtitle={`${weddingConfig.wedding.displayDateBengali} · ${weddingConfig.wedding.displayTime}`}
        />

        {isComplete ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            className="royal-frame mx-auto max-w-2xl rounded-3xl bg-maroon-900/85 px-8 py-12"
          >
            <div className="mb-4 flex items-center justify-center gap-4 text-gold-300">
              <BrassDiya className="h-10 w-10" />
              <LotusMotif className="h-8 w-14" />
              <BrassDiya className="h-10 w-10" />
            </div>
            <h3 className="text-gold-foil font-bengali text-3xl font-bold sm:text-5xl">
              আজ আমাদের শুভ প্রীতিভোজ!
            </h3>
            <p className="mt-3 font-display text-2xl italic text-ivory sm:text-3xl">
              Today is our Reception celebration!
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
            <TimeUnit value={days} label="Days" bengali="দিন" />
            <TimeUnit value={hours} label="Hours" bengali="ঘণ্টা" />
            <TimeUnit value={minutes} label="Minutes" bengali="মিনিট" />
            <TimeUnit value={seconds} label="Seconds" bengali="সেকেন্ড" />
          </div>
        )}
      </div>
    </section>
  );
};
