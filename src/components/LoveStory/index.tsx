import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import { LotusMotif, SectionHeader } from '../CulturalMotifs';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const LoveStory: React.FC = () => {
  const lineRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !lineRef.current || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            end: 'bottom 78%',
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Requirement: section hides itself cleanly if no story content is configured
  if (!weddingConfig.loveStory || weddingConfig.loveStory.length === 0) {
    return null;
  }

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative overflow-hidden py-16 sm:py-28"
      style={{
        background:
          'linear-gradient(180deg, #210308 0%, #3d0710 50%, #220308 100%)',
      }}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Leading to the Big Day"
          bengaliTitle="শুভ লগ্নের পথচলা"
          englishTitle="The Journey Ahead"
          subtitle="Every cherished step leading up to the auspicious wedding evening we warmly invite you to grace with your blessings."
        />

        <div className="relative">
          {/* Connecting Golden Timeline Line */}
          <div
            className="absolute bottom-0 left-5 top-0 w-px bg-gold-400/20 md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />
          <div
            ref={lineRef}
            style={{ transformOrigin: 'top center' }}
            className="absolute bottom-0 left-5 top-0 w-[2px] bg-gradient-to-b from-gold-300 via-gold-400 to-gold-200 shadow-[0_0_12px_rgba(198,161,91,0.55)] md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          <div className="space-y-12 sm:space-y-24">
            {weddingConfig.loveStory.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 34 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="relative grid grid-cols-1 items-center gap-6 pl-11 md:grid-cols-2 md:gap-14 md:pl-0"
                >
                  {/* Golden Step Node */}
                  <div className="absolute left-0.5 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full border-2 border-gold-200 bg-maroon-900 font-display text-xs font-semibold text-gold-100 shadow-goldGlow sm:left-0 sm:h-10 sm:w-10 sm:text-sm md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2">
                    {item.step}
                  </div>

                  {/* Image Card */}
                  <div
                    className={`${isEven ? 'md:order-1 md:pr-8' : 'md:order-2 md:pl-8'}`}
                  >
                    <div className="royal-frame group overflow-hidden rounded-2xl bg-maroon-900/70 p-2">
                      <div className="aspect-[4/3] overflow-hidden rounded-xl">
                        <img
                          src={item.image}
                          alt={item.alt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Story Copy Card */}
                  <div
                    className={`${
                      isEven ? 'md:order-2 md:pl-8 md:text-left' : 'md:order-1 md:pr-8 md:text-right'
                    }`}
                  >
                    <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-gold-300">
                      {item.date}
                    </p>
                    <h3 className="mt-2 font-bengali text-2xl font-semibold text-gold-100 sm:text-3xl">
                      {item.bengaliTitle}
                    </h3>
                    <p className="mt-1 font-display text-xl italic text-ivory/90 sm:text-2xl">
                      {item.englishTitle}
                    </p>
                    <div
                      className={`my-4 flex items-center gap-3 ${
                        isEven ? 'justify-start' : 'md:justify-end'
                      }`}
                    >
                      <span className="h-px w-12 bg-gold-400/50" />
                      <LotusMotif className="h-5 w-8 text-gold-300/80" />
                    </div>
                    <p className="font-sans text-sm leading-relaxed text-cream/80 sm:text-base">
                      {item.description}
                    </p>
                    <p
                      className={`mt-4 inline-flex items-center gap-1.5 font-serif text-sm italic text-gold-200/85 ${
                        isEven ? '' : 'md:flex-row-reverse'
                      }`}
                    >
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-300" />
                      {item.location}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
