import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Crown, MapPin } from 'lucide-react';
import { PersonProfile, weddingConfig } from '../../config/weddingConfig';
import {
  AlpanaMandala,
  OrnateCorner,
  SectionHeader,
  ShankhaIcon,
} from '../CulturalMotifs';

interface FamilyCardProps {
  profile: PersonProfile;
  isHostFamily?: boolean;
  familyHeadingBengali: string;
  familyHeadingEnglish: string;
  personLabel: string;
  delay: number;
}

const FamilyCard: React.FC<FamilyCardProps> = ({
  profile,
  isHostFamily = false,
  familyHeadingBengali,
  familyHeadingEnglish,
  personLabel,
  delay,
}) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [imgError, setImgError] = useState(false);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 6, ry: x * 6 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
      className="perspective-1200"
    >
      <motion.article
        onPointerMove={handleMove}
        onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: 'spring', stiffness: 130, damping: 18 }}
        className={`preserve-3d royal-frame group relative overflow-hidden rounded-2xl p-5 text-center sm:rounded-3xl sm:p-10 ${
          isHostFamily
            ? 'border-2 border-gold-300/80 bg-gradient-to-b from-maroon-700/90 via-maroon-800/90 to-maroon-950/95 shadow-[0_30px_90px_-18px_rgba(198,161,91,0.3)]'
            : 'bg-gradient-to-b from-maroon-800/75 to-maroon-950/92'
        }`}
      >
        <OrnateCorner className="pointer-events-none absolute left-3 top-3 h-10 w-10 text-gold-300/70 sm:h-12 sm:w-12" />
        <OrnateCorner className="pointer-events-none absolute right-3 top-3 h-10 w-10 rotate-90 text-gold-300/70 sm:h-12 sm:w-12" />
        <OrnateCorner className="pointer-events-none absolute bottom-3 left-3 h-10 w-10 -rotate-90 text-gold-300/70 sm:h-12 sm:w-12" />
        <OrnateCorner className="pointer-events-none absolute bottom-3 right-3 h-10 w-10 rotate-180 text-gold-300/70 sm:h-12 sm:w-12" />

        {/* Family Section Heading & Host Badge */}
        <div className="mb-7 flex flex-col items-center">
          {isHostFamily ? (
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-gold-200/80 bg-gold-400 px-4 py-1 font-sans text-[10px] font-bold uppercase tracking-[0.24em] text-maroon-950 shadow-goldGlow">
              <Crown className="h-3 w-3" />
              Host Family · ছেলের পক্ষ
            </span>
          ) : (
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-gold-400/45 bg-maroon-900/75 px-4 py-1 font-sans text-[10px] uppercase tracking-[0.24em] text-gold-200">
              In Loving Union With
            </span>
          )}

          <h3 className="text-gold-foil font-bengali text-3xl font-semibold sm:text-4xl">
            {familyHeadingBengali}
          </h3>
          <p className="mt-1 font-display text-xl italic text-ivory/90 sm:text-2xl">
            {familyHeadingEnglish}
          </p>
          <p className="mt-0.5 font-sans text-[11px] uppercase tracking-[0.26em] text-gold-300/80">
            {profile.familyName} · {profile.familyNameBengali}
          </p>
        </div>

        {/* Layout: Wide feature card for Groom's Host Family, refined symmetrical card for Bride's */}
        <div
          className={`grid grid-cols-1 items-center gap-8 ${
            isHostFamily ? 'md:grid-cols-12 md:text-left' : 'max-w-3xl mx-auto md:grid-cols-12 md:text-left'
          }`}
        >
          {/* Portrait Frame */}
          <div className="mx-auto w-full max-w-[230px] sm:max-w-[290px] md:col-span-5">
            <div
              className={`aspect-[3/4] w-full overflow-hidden rounded-t-[155px] rounded-b-2xl p-2 shadow-[0_20px_50px_rgba(0,0,0,0.65)] ${
                isHostFamily
                  ? 'border-2 border-gold-200/85 bg-gold-400/10'
                  : 'border border-gold-400/65 bg-maroon-900/40'
              }`}
            >
              <div className="h-full w-full overflow-hidden rounded-t-[145px] rounded-b-xl border border-gold-400/40 bg-maroon-900">
                {imgError ? (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-maroon-900 p-6 text-gold-200">
                    <span className="font-bengali text-5xl">{profile.initials}</span>
                    <p className="mt-3 font-display text-lg">{profile.name}</p>
                  </div>
                ) : (
                  <img
                    src={profile.image}
                    alt={profile.alt}
                    onError={() => setImgError(true)}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Family Details Column */}
          <div className="md:col-span-7 md:pl-4">
            <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-gold-300/90">
              {personLabel}
            </p>
            <h4 className="text-gold-foil mt-1 font-display text-3xl font-semibold sm:text-4xl">
              {profile.name}
            </h4>
            <p className="mt-1 font-bengali text-xl text-gold-100/95">{profile.bengaliName}</p>

            <div className="gold-rule my-5 w-full md:w-4/5" />

            <dl className="space-y-3 text-sm sm:text-base">
              {profile.father && (
                <div>
                  <dt className="font-sans text-[10px] uppercase tracking-[0.24em] text-gold-300/75">
                    Father · পিতা
                  </dt>
                  <dd className="mt-0.5 font-serif text-lg text-ivory">
                    {profile.father}{' '}
                    {profile.fatherBengali && (
                      <span className="font-bengali text-sm text-gold-200/85">
                        ({profile.fatherBengali})
                      </span>
                    )}
                  </dd>
                </div>
              )}
              {profile.mother && (
                <div>
                  <dt className="font-sans text-[10px] uppercase tracking-[0.24em] text-gold-300/75">
                    Mother · মাতা
                  </dt>
                  <dd className="mt-0.5 font-serif text-lg text-ivory">
                    {profile.mother}{' '}
                    {profile.motherBengali && (
                      <span className="font-bengali text-sm text-gold-200/85">
                        ({profile.motherBengali})
                      </span>
                    )}
                  </dd>
                </div>
              )}
              {!profile.father && !profile.mother && (
                <div>
                  <dt className="font-sans text-[10px] uppercase tracking-[0.24em] text-gold-300/75">
                    Family · পরিবার
                  </dt>
                  <dd className="mt-0.5 font-serif text-lg text-ivory">
                    {profile.familyName}{' '}
                    <span className="font-bengali text-sm text-gold-200/85">
                      ({profile.familyNameBengali})
                    </span>
                  </dd>
                </div>
              )}
              {profile.grandparents && (
                <div>
                  <dt className="font-sans text-[10px] uppercase tracking-[0.24em] text-gold-300/70">
                    Grandparents · ঠাকুরদা ও ঠাকুরমা
                  </dt>
                  <dd className="mt-0.5 font-sans text-xs text-cream/80">
                    {profile.grandparents}
                  </dd>
                  {profile.grandparentsBengali && (
                    <dd className="mt-0.5 font-bengali text-xs text-gold-200/80">
                      {profile.grandparentsBengali}
                    </dd>
                  )}
                </div>
              )}
              {profile.familyAddress && (
                <div className="mt-4 rounded-2xl border border-gold-400/35 bg-maroon-950/60 p-4">
                  <dt className="flex items-center justify-center gap-1.5 font-sans text-[10px] uppercase tracking-[0.24em] text-gold-300 md:justify-start">
                    <MapPin className="h-3.5 w-3.5" />
                    {isHostFamily ? 'Family Address · নিবাস' : 'Family Address · নিবাস (বিবাহ বাসর)'}
                  </dt>
                  <dd className="mt-1 font-sans text-sm text-ivory/90">
                    {profile.familyAddress}
                  </dd>
                  {profile.familyAddressBengali && (
                    <dd className="mt-0.5 font-bengali text-xs text-gold-200/80">
                      {profile.familyAddressBengali}
                    </dd>
                  )}
                </div>
              )}
            </dl>

            <p className="mt-5 font-sans text-sm leading-relaxed text-cream/75">{profile.bio}</p>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
};

export const CoupleSection: React.FC = () => {
  return (
    <section id="couple" className="royal-damask-bg relative overflow-hidden py-16 sm:py-28">
      {/* Subtle rotating Alpana watermark */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-gold-400/[0.06]"
        aria-hidden="true"
      >
        <AlpanaMandala className="h-[680px] w-[680px] animate-slow-spin-reverse" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Official Host Introduction · ছেলের পক্ষ"
          bengaliTitle="পরিবার পরিচিতি"
          englishTitle="Introducing Both Families"
          subtitle="With immense joy, the Purkait family cordially invites you to join us as our beloved son prepares to begin his new chapter with Prativa."
        />

        <div className="space-y-12">
          {/* FIRST & VISUALLY PRIORITIZED: GROOM'S FAMILY (Host) */}
          <FamilyCard
            profile={weddingConfig.groom}
            isHostFamily
            familyHeadingBengali="বরের পরিবার"
            familyHeadingEnglish="The Groom's Family"
            personLabel="Our Beloved Son · আমাদের প্রিয় পুত্র"
            delay={0.05}
          />

          {/* Auspicious Union Divider */}
          <div className="flex items-center justify-center gap-4 text-gold-300/85">
            <span className="h-px w-16 bg-gold-400/40 sm:w-28" />
            <ShankhaIcon className="h-8 w-8" />
            <span className="font-bengali text-lg tracking-wide text-gold-200">
              শুভ পরিণয়
            </span>
            <ShankhaIcon className="h-8 w-8 -scale-x-100" />
            <span className="h-px w-16 bg-gold-400/40 sm:w-28" />
          </div>

          {/* SECOND: BRIDE'S FAMILY */}
          <FamilyCard
            profile={weddingConfig.bride}
            familyHeadingBengali="কনের পরিবার"
            familyHeadingEnglish="The Bride's Family"
            personLabel="The Bride · শুভকন্যা"
            delay={0.14}
          />
        </div>
      </div>
    </section>
  );
};
