import React from 'react';

interface MotifProps {
  className?: string;
}

/** Traditional Bengali circular Alpana mandala motif */
export const AlpanaMandala: React.FC<MotifProps> = ({ className = 'w-64 h-64' }) => {
  const petals = Array.from({ length: 12 }, (_, i) => i * 30);
  const outerDots = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="100" cy="100" r="95" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.55" />
      <circle cx="100" cy="100" r="84" stroke="currentColor" strokeWidth="1" opacity="0.65" />
      <circle cx="100" cy="100" r="64" stroke="currentColor" strokeWidth="0.9" opacity="0.5" />
      <circle cx="100" cy="100" r="30" stroke="currentColor" strokeWidth="1" opacity="0.7" />
      <circle cx="100" cy="100" r="10" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="100" cy="100" r="3.5" fill="currentColor" />

      {petals.map((angle) => (
        <g key={angle} transform={`rotate(${angle} 100 100)`}>
          {/* Inner lotus petal */}
          <path
            d="M100 30 C107 44, 108 56, 100 66 C92 56, 93 44, 100 30Z"
            stroke="currentColor"
            strokeWidth="0.95"
            fill="currentColor"
            fillOpacity="0.06"
          />
          {/* Outer paisley / kalka crest */}
          <path
            d="M100 16 C109 28, 112 46, 100 60 C88 46, 91 28, 100 16Z"
            stroke="currentColor"
            strokeWidth="0.85"
            opacity="0.72"
          />
          <circle cx="100" cy="11" r="1.6" fill="currentColor" opacity="0.8" />
        </g>
      ))}

      {outerDots.map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const x = 100 + Math.cos(rad) * 89.5;
        const y = 100 + Math.sin(rad) * 89.5;
        return <circle key={`d-${angle}`} cx={x} cy={y} r="1.35" fill="currentColor" opacity="0.75" />;
      })}
    </svg>
  );
};

/** Delicate ornamental filigree corner for antique gold frames */
export const OrnateCorner: React.FC<MotifProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
    <path d="M4 60V24C4 12.95 12.95 4 24 4H60" stroke="currentColor" strokeWidth="1.8" />
    <path d="M12 52V26C12 18.27 18.27 12 26 12H52" stroke="currentColor" strokeWidth="1" opacity="0.7" />
    <path
      d="M18 18C26 18 28 24 28 28C24 28 18 26 18 18Z"
      fill="currentColor"
      fillOpacity="0.45"
      stroke="currentColor"
      strokeWidth="0.9"
    />
    <circle cx="12" cy="12" r="2.6" fill="currentColor" />
    <circle cx="38" cy="8" r="1.5" fill="currentColor" opacity="0.8" />
    <circle cx="8" cy="38" r="1.5" fill="currentColor" opacity="0.8" />
  </svg>
);

/** Traditional Bengali Shankha (conch shell) icon */
export const ShankhaIcon: React.FC<MotifProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
    <path
      d="M12 38C12 24 24 14 38 14C46 14 52 19 52 25C52 33 43 39 34 42C26 45 20 49 16 52C12 49 12 44 12 38Z"
      stroke="currentColor"
      strokeWidth="1.7"
      fill="currentColor"
      fillOpacity="0.1"
    />
    <path d="M22 39C25 32 33 27 42 26" stroke="currentColor" strokeWidth="1.2" opacity="0.8" />
    <path d="M27 42C31 36 39 32 47 31" stroke="currentColor" strokeWidth="1.1" opacity="0.65" />
    <path d="M36 22C39 20 43 20 45 22C46 25 43 28 39 27" stroke="currentColor" strokeWidth="1.2" />
    <path d="M12 38L6 41L10 46" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="48" cy="18" r="1.8" fill="currentColor" opacity="0.7" />
  </svg>
);

/** Traditional Bengali Lotus Blossom motif */
export const LotusMotif: React.FC<MotifProps> = ({ className = 'w-14 h-9' }) => (
  <svg viewBox="0 0 96 54" fill="none" aria-hidden="true" className={className}>
    <path
      d="M48 6C54 16 57 26 57 34C57 40 53 45 48 47C43 45 39 40 39 34C39 26 42 16 48 6Z"
      stroke="currentColor"
      strokeWidth="1.5"
      fill="currentColor"
      fillOpacity="0.18"
    />
    <path
      d="M48 46C38 42 30 34 26 19C35 22 41 29 45 39"
      stroke="currentColor"
      strokeWidth="1.4"
      fill="currentColor"
      fillOpacity="0.1"
    />
    <path
      d="M48 46C58 42 66 34 70 19C61 22 55 29 51 39"
      stroke="currentColor"
      strokeWidth="1.4"
      fill="currentColor"
      fillOpacity="0.1"
    />
    <path
      d="M46 47C30 46 18 40 10 30C22 30 32 34 41 42"
      stroke="currentColor"
      strokeWidth="1.2"
      fill="currentColor"
      fillOpacity="0.08"
    />
    <path
      d="M50 47C66 46 78 40 86 30C74 30 64 34 55 42"
      stroke="currentColor"
      strokeWidth="1.2"
      fill="currentColor"
      fillOpacity="0.08"
    />
    <circle cx="48" cy="49" r="2.2" fill="currentColor" />
  </svg>
);

/** Brass Diya with gently flickering flame */
export const BrassDiya: React.FC<MotifProps & { animated?: boolean }> = ({
  className = 'w-12 h-12',
  animated = true,
}) => (
  <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
    {/* Soft glow */}
    <circle cx="32" cy="24" r="14" fill="#F2C46D" fillOpacity="0.18" />
    {/* Flame */}
    <g className={animated ? 'animate-flame' : undefined}>
      <path
        d="M32 10C37 18 39 24 36.5 29C35 31.8 29 31.8 27.5 29C25 24 27 18 32 10Z"
        fill="#F6C96E"
      />
      <path
        d="M32 16C34.5 20.5 35.5 24 34 27C33.3 28.4 30.7 28.4 30 27C28.5 24 29.5 20.5 32 16Z"
        fill="#FFF8EA"
      />
    </g>
    {/* Wick */}
    <path d="M32 29V34" stroke="#39251E" strokeWidth="1.8" strokeLinecap="round" />
    {/* Brass bowl */}
    <path
      d="M11 36C14 48 22 52 32 52C42 52 50 48 53 36H11Z"
      fill="#C6A15B"
      fillOpacity="0.28"
      stroke="currentColor"
      strokeWidth="1.6"
    />
    <path d="M18 36C21 43 26 46 32 46C38 46 43 43 46 36" stroke="currentColor" strokeWidth="1" opacity="0.6" />
    <path d="M22 54H42" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

/** Traditional Bengali Shola Topor silhouette motif */
export const ToporMotif: React.FC<MotifProps> = ({ className = 'w-10 h-12' }) => (
  <svg viewBox="0 0 64 78" fill="none" aria-hidden="true" className={className}>
    <path
      d="M32 4L35 18L44 26L38 30L49 48C53 56 54 64 54 68H10C10 64 11 56 15 48L26 30L20 26L29 18L32 4Z"
      stroke="currentColor"
      strokeWidth="1.5"
      fill="currentColor"
      fillOpacity="0.12"
    />
    <path d="M14 58C24 54 40 54 50 58" stroke="currentColor" strokeWidth="1.2" opacity="0.8" />
    <path d="M18 48C26 45 38 45 46 48" stroke="currentColor" strokeWidth="1" opacity="0.7" />
    <circle cx="32" cy="18" r="2.2" fill="currentColor" />
    <circle cx="32" cy="36" r="2" fill="currentColor" opacity="0.8" />
    <path d="M6 70H58" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/** Ornamental Wedding Bell hanging motif */
export const WeddingBell: React.FC<MotifProps> = ({ className = 'w-8 h-12' }) => (
  <svg viewBox="0 0 44 68" fill="none" aria-hidden="true" className={className}>
    <line x1="22" y1="0" x2="22" y2="20" stroke="currentColor" strokeWidth="1.2" opacity="0.75" />
    <circle cx="22" cy="22" r="3" stroke="currentColor" strokeWidth="1.3" />
    <path
      d="M12 46C12 34 15 26 22 26C29 26 32 34 32 46L36 52H8L12 46Z"
      fill="currentColor"
      fillOpacity="0.2"
      stroke="currentColor"
      strokeWidth="1.4"
    />
    <circle cx="22" cy="56" r="3" fill="currentColor" />
    <circle cx="14" cy="12" r="1.4" fill="#D98B2B" />
    <circle cx="30" cy="12" r="1.4" fill="#D98B2B" />
  </svg>
);

/** Graceful Banana Leaf accent for festive framing */
export const BananaLeafAccent: React.FC<MotifProps> = ({ className = 'w-14 h-20' }) => (
  <svg viewBox="0 0 60 90" fill="none" aria-hidden="true" className={className}>
    <path
      d="M30 86C14 68 8 44 18 22C22 12 28 6 30 4C32 6 38 12 42 22C52 44 46 68 30 86Z"
      fill="#2E4A2E"
      fillOpacity="0.35"
      stroke="currentColor"
      strokeWidth="1.1"
    />
    <line x1="30" y1="86" x2="30" y2="8" stroke="currentColor" strokeWidth="1.1" opacity="0.7" />
    <path d="M30 28L19 21M30 40L15 32M30 52L16 44M30 64L20 58" stroke="currentColor" strokeWidth="0.7" opacity="0.45" />
    <path d="M30 28L41 21M30 40L45 32M30 52L44 44M30 64L40 58" stroke="currentColor" strokeWidth="0.7" opacity="0.45" />
  </svg>
);

/** Marigold floral garland strip divider */
export const MarigoldGarland: React.FC<MotifProps> = ({ className = 'w-full h-10' }) => (
  <svg
    viewBox="0 0 600 48"
    preserveAspectRatio="none"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    {[0, 150, 300, 450].map((offset) => (
      <g key={offset}>
        <path
          d={`M${offset} 6 Q${offset + 75} 40 ${offset + 150} 6`}
          stroke="#C6A15B"
          strokeWidth="1.2"
          opacity="0.55"
        />
        {[18, 42, 75, 108, 132].map((dx, i) => {
          const x = offset + dx;
          const t = dx / 150;
          const y = (1 - t) * (1 - t) * 6 + 2 * (1 - t) * t * 40 + t * t * 6;
          const fill = i % 2 === 0 ? '#D9822B' : '#FFF4D8';
          return (
            <g key={`${offset}-${dx}`}>
              <circle cx={x} cy={y} r={i === 2 ? 6.5 : 5} fill={fill} fillOpacity="0.88" />
              <circle cx={x} cy={y} r={i === 2 ? 2.5 : 1.8} fill="#8B1426" fillOpacity="0.55" />
            </g>
          );
        })}
      </g>
    ))}
  </svg>
);

/** Section header ornament with lotus and golden lines */
export const SectionHeader: React.FC<{
  eyebrow?: string;
  bengaliTitle: string;
  englishTitle: string;
  subtitle?: string;
  light?: boolean;
}> = ({ eyebrow, bengaliTitle, englishTitle, subtitle, light = false }) => (
  <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
    {eyebrow && (
      <p
        className={`mb-3 font-sans text-[11px] uppercase tracking-[0.38em] ${
          light ? 'text-maroon-700/80' : 'text-gold-300/90'
        }`}
      >
        {eyebrow}
      </p>
    )}
    <h2
      className={`font-bengali text-3xl font-semibold leading-snug sm:text-4xl md:text-5xl ${
        light ? 'text-maroon-700' : 'text-gold-foil'
      }`}
    >
      {bengaliTitle}
    </h2>
    <p
      className={`mt-2 font-display text-2xl italic tracking-wide sm:text-3xl ${
        light ? 'text-espresso' : 'text-ivory/95'
      }`}
    >
      {englishTitle}
    </p>
    <div className="mt-5 flex items-center justify-center gap-4">
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold-400/80 sm:w-24" />
      <LotusMotif className={`h-7 w-12 ${light ? 'text-maroon-700' : 'text-gold-300'}`} />
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold-400/80 sm:w-24" />
    </div>
    {subtitle && (
      <p
        className={`mt-5 font-sans text-sm leading-relaxed sm:text-base ${
          light ? 'text-espresso/80' : 'text-cream/75'
        }`}
      >
        {subtitle}
      </p>
    )}
  </div>
);
