import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { GalleryCategory, weddingConfig } from '../../config/weddingConfig';
import { SectionHeader } from '../CulturalMotifs';

const CATEGORIES: ('All' | GalleryCategory)[] = [
  'All',
  'Couple',
  'Engagement',
  'Pre-wedding',
  'Family',
  'Wedding preparations',
];

export const Gallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryCategory>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return weddingConfig.gallery;
    return weddingConfig.gallery.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const activeItem = activeIndex !== null ? filteredItems[activeIndex] ?? null : null;

  const goNext = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex + 1) % filteredItems.length);
  };

  const goPrev = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex - 1 + filteredItems.length) % filteredItems.length);
  };

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!weddingConfig.gallery.length) return null;

  return (
    <section
      id="gallery"
      className="relative overflow-hidden py-16 sm:py-28"
      style={{
        background:
          'linear-gradient(180deg, #210308 0%, #37060f 55%, #1d0307 100%)',
      }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="A Sneak Peek"
          bengaliTitle="উৎসবের আভাস ও ঝলক"
          englishTitle="Glimpses of What Awaits"
          subtitle="Pre-wedding portraits, Ashirbad blessings, and the traditional Bengali celebrations we are preparing to welcome you with."
        />

        {/* Category Filter Pills (Smooth Horizontal Scroll on Mobile) */}
        <div className="no-scrollbar -mx-5 mb-8 flex flex-nowrap items-center gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:mb-12 sm:flex-wrap sm:justify-center sm:gap-2.5 sm:overflow-visible sm:px-0">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  setActiveIndex(null);
                }}
                className={`shrink-0 rounded-full border px-4 py-2 font-sans text-[10.5px] uppercase tracking-[0.18em] transition sm:text-[11px] sm:tracking-[0.2em] ${
                  active
                    ? 'border-gold-200 bg-gold-400 font-semibold text-maroon-950 shadow-goldGlow'
                    : 'border-gold-400/35 bg-maroon-950/60 text-gold-100/85 hover:border-gold-300 hover:bg-maroon-800/70'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Balanced Responsive Editorial Grid (Perfectly aligned rows on Mobile & Desktop) */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {filteredItems.map((item, idx) => {
            const isWideFeature =
              item.aspect === 'wide' && selectedCategory === 'All';
            return (
              <motion.button
                key={item.id}
                type="button"
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.5 }}
                onClick={() => setActiveIndex(idx)}
                className={`group relative block w-full overflow-hidden rounded-2xl border border-gold-400/40 bg-maroon-900/70 text-left shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 ${
                  isWideFeature
                    ? 'col-span-2 aspect-[16/9] lg:col-span-2 lg:h-full lg:aspect-auto'
                    : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-maroon-950/92 via-maroon-950/20 to-transparent p-2.5 opacity-95 transition sm:p-5 sm:opacity-0 sm:group-hover:opacity-100">
                  <span className="hidden font-sans text-[10px] uppercase tracking-[0.24em] text-gold-300 sm:block">
                    {item.category}
                  </span>
                  <p className="mt-0.5 font-bengali text-xs font-medium text-gold-100 sm:mt-1 sm:text-lg">
                    {item.bengaliCaption}
                  </p>
                  <div className="mt-0.5 hidden items-center justify-between sm:mt-1 sm:flex">
                    <p className="font-display text-base italic text-ivory/90">{item.title}</p>
                    <ZoomIn className="h-4 w-4 text-gold-200" />
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal with Keyboard & Touch Swipe Support */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const diff = e.changedTouches[0].clientX - touchStartX.current;
              if (diff > 50) goPrev();
              else if (diff < -50) goNext();
              touchStartX.current = null;
            }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-maroon-950/95 p-4 backdrop-blur-lg sm:p-8"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex(null);
              }}
              aria-label="Close gallery lightbox"
              className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-gold-300/60 bg-maroon-900/80 text-gold-100 transition hover:bg-gold-400 hover:text-maroon-950"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              aria-label="Previous photograph"
              className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold-300/50 bg-maroon-900/80 text-gold-100 transition hover:bg-gold-400 hover:text-maroon-950 sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              aria-label="Next photograph"
              className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold-300/50 bg-maroon-900/80 text-gold-100 transition hover:bg-gold-400 hover:text-maroon-950 sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] max-w-4xl flex-col items-center overflow-hidden rounded-2xl border border-gold-400/55 bg-maroon-950 p-2 shadow-royal sm:p-3"
            >
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                className="max-h-[72vh] w-auto rounded-xl object-contain"
              />
              <div className="w-full px-4 py-3 text-center">
                <p className="font-bengali text-lg text-gold-200">
                  {activeItem.bengaliCaption}
                </p>
                <p className="font-display text-lg italic text-ivory">
                  {activeItem.title}{' '}
                  <span className="ml-2 font-sans text-xs not-italic text-cream/60">
                    ({activeIndex + 1} / {filteredItems.length})
                  </span>
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
