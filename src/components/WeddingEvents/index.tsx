import React from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, Clock, MapPin, Navigation, Sparkles } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import { buildGoogleCalendarUrl } from '../../utils/calendar';
import { MarigoldGarland, OrnateCorner, SectionHeader } from '../CulturalMotifs';

export const WeddingEvents: React.FC = () => {
  return (
    <section id="events" className="royal-damask-bg relative overflow-hidden py-16 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 opacity-70">
          <MarigoldGarland className="mx-auto h-9 max-w-3xl" />
        </div>

        <SectionHeader
          eyebrow="You Are Cordially Invited"
          bengaliTitle="আসন্ন অনুষ্ঠানের সূচি"
          englishTitle="Schedule of Celebrations"
          subtitle={`We warmly invite you and your family to join us across all ${weddingConfig.events.length} upcoming auspicious ceremonies.`}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          {weddingConfig.events.map((event, idx) => (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: idx * 0.08 }}
              className={`royal-frame group flex h-full flex-col overflow-hidden rounded-3xl bg-gradient-to-b from-maroon-800/90 to-maroon-950/95 ${
                weddingConfig.events.length % 2 === 1 &&
                idx === weddingConfig.events.length - 1
                  ? 'lg:col-span-2 lg:mx-auto lg:w-full lg:max-w-2xl'
                  : ''
              }`}
            >
              <OrnateCorner className="pointer-events-none absolute right-2 top-2 z-10 h-9 w-9 rotate-90 text-gold-300/75" />

              {/* Event Photograph */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-gold-400/35">
                <img
                  src={event.image}
                  alt={event.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-maroon-950 via-transparent to-maroon-950/20" />
                <span className="absolute left-5 top-5 rounded-full border border-gold-300/70 bg-maroon-950/80 px-3.5 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-200 backdrop-blur-sm">
                  {event.label}
                </span>
              </div>

              {/* Event Details */}
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <h3 className="text-gold-foil font-bengali text-3xl font-semibold">
                  {event.bengaliTitle}
                </h3>
                <p className="mt-1 font-display text-2xl italic text-ivory">
                  {event.englishTitle}
                </p>

                <p className="mt-4 font-sans text-sm leading-relaxed text-cream/80">
                  {event.description}
                </p>

                <div className="my-6 space-y-2.5 border-y border-gold-400/20 py-4 text-sm text-ivory/90">
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                    <div>
                      <p className="font-medium text-gold-100">{event.displayDate}</p>
                      <p className="font-sans text-xs text-cream/70">{event.displayTime}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                    <div>
                      <p className="font-medium text-gold-100">{event.venue}</p>
                      <p className="font-sans text-xs text-cream/70">{event.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                    <p className="font-sans text-xs text-gold-200/90">
                      <span className="uppercase tracking-[0.16em] text-cream/60">Attire:</span>{' '}
                      {event.attire}
                    </p>
                  </div>
                </div>

                <div className="mt-auto flex flex-col gap-2.5 sm:flex-row sm:gap-3">
                  <a
                    href={buildGoogleCalendarUrl(event)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full border border-gold-300/70 bg-gold-400/95 px-4 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-maroon-950 transition hover:bg-gold-200"
                  >
                    <CalendarPlus className="h-3.5 w-3.5" />
                    Add to Calendar
                  </a>
                  <a
                    href={event.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full border border-gold-400/50 bg-maroon-900/70 px-4 py-2.5 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-gold-100 transition hover:border-gold-200 hover:bg-maroon-800"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    Get Directions
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
