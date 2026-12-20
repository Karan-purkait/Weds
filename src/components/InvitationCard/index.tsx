import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, RotateCw, Share2 } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import { downloadInvitationPdf } from '../../utils/downloadCard';
import { buildShareWhatsAppUrl } from '../../utils/whatsapp';
import {
  AlpanaMandala,
  BrassDiya,
  LotusMotif,
  OrnateCorner,
  SectionHeader,
  ShankhaIcon,
  ToporMotif,
} from '../CulturalMotifs';

export const InvitationCard: React.FC = () => {
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [downloading, setDownloading] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const touchStartX = useRef<number | null>(null);
  const printableRef = useRef<HTMLDivElement | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 3200);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 12, ry: px * 14 });
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      setFlipped((prev) => !prev);
    }
    touchStartX.current = null;
  };

  const handleDownload = async () => {
    if (!printableRef.current || downloading) return;
    setDownloading(true);
    try {
      await downloadInvitationPdf(printableRef.current);
      showToast('Your royal invitation PDF has been downloaded.');
    } catch {
      showToast('Could not generate PDF right now. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: weddingConfig.site.seoTitle,
      text: `With immense joy, the ${weddingConfig.groom.familyName} (ছেলের পক্ষ) invites you to celebrate the wedding of our beloved son ${weddingConfig.groom.name} & ${weddingConfig.bride.name} on ${weddingConfig.wedding.displayDate} at ${weddingConfig.wedding.venue}.`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // user canceled or API refused -> fall back to WhatsApp share
      }
    }
    window.open(buildShareWhatsAppUrl(), '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="invitation"
      className="relative overflow-hidden py-16 sm:py-28"
      style={{
        background:
          'radial-gradient(circle at 50% 45%, #4f0b16 0%, #2b040a 56%, #180205 100%)',
      }}
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Digital Keepsake"
          bengaliTitle="আমন্ত্রণ পত্র"
          englishTitle="Interactive 3D Wedding Card"
          subtitle="Tap, swipe, or click the card to flip between the royal cover and the traditional Bengali invitation message."
        />

        {/* 3D Interactive Card Stage */}
        <div
          className="perspective-1600 mx-auto flex max-w-[460px] flex-col items-center"
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <motion.div
            animate={{
              rotateX: tilt.rx,
              rotateY: (flipped ? 180 : 0) + tilt.ry,
              y: [0, -6, 0],
            }}
            transition={{
              rotateX: { type: 'spring', stiffness: 120, damping: 18 },
              rotateY: { type: 'spring', stiffness: 90, damping: 16 },
              y: { duration: 5.2, repeat: Infinity, ease: 'easeInOut' },
            }}
            onClick={() => setFlipped((prev) => !prev)}
            role="button"
            tabIndex={0}
            aria-label={flipped ? 'Flip invitation card to front' : 'Flip invitation card to back'}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setFlipped((prev) => !prev);
              }
            }}
            className="preserve-3d relative min-h-[495px] w-full cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 sm:aspect-[3/4.15] sm:min-h-0"
          >
            {/* FRONT FACE */}
            <div className="backface-hidden velvet-surface royal-frame absolute inset-0 flex flex-col items-center justify-between overflow-hidden rounded-[22px] p-6 text-center sm:rounded-[26px] sm:p-10">
              <OrnateCorner className="pointer-events-none absolute left-4 top-4 h-12 w-12 text-gold-300/75" />
              <OrnateCorner className="pointer-events-none absolute right-4 top-4 h-12 w-12 rotate-90 text-gold-300/75" />
              <OrnateCorner className="pointer-events-none absolute bottom-4 left-4 h-12 w-12 -rotate-90 text-gold-300/75" />
              <OrnateCorner className="pointer-events-none absolute bottom-4 right-4 h-12 w-12 rotate-180 text-gold-300/75" />

              {/* Subtle Alpana background */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-gold-400/[0.11]">
                <AlpanaMandala className="h-[340px] w-[340px]" />
              </div>

              <div className="relative z-10 flex items-center gap-3 text-gold-200">
                <ShankhaIcon className="h-6 w-6" />
                <span className="font-bengali text-sm tracking-[0.2em]">প্রজাপতয়ে নমঃ</span>
                <ShankhaIcon className="h-6 w-6 -scale-x-100" />
              </div>

              <div className="relative z-10 my-auto flex flex-col items-center">
                <ToporMotif className="mb-3 h-14 w-12 text-gold-300/90" />
                <p className="text-gold-foil font-bengali text-4xl font-semibold sm:text-5xl">
                  {weddingConfig.invitationText.frontTitle}
                </p>
                <p className="mt-1 font-display text-sm uppercase tracking-[0.34em] text-gold-200/80">
                  {weddingConfig.invitationText.frontSubtitle}
                </p>

                <div className="my-6 flex items-center gap-3">
                  <span className="h-px w-12 bg-gold-300/60" />
                  <LotusMotif className="h-6 w-10 text-gold-200" />
                  <span className="h-px w-12 bg-gold-300/60" />
                </div>

                <h3 className="font-display text-3xl font-semibold text-ivory sm:text-4xl">
                  {weddingConfig.groom.name.split(' ')[0]}
                </h3>
                <span className="my-1 text-xl text-rose-400" aria-label="loves">
                  ❤️
                </span>
                <h3 className="font-display text-3xl font-semibold text-ivory sm:text-4xl">
                  {weddingConfig.bride.name.split(' ')[0]}
                </h3>
                <p className="mt-3 font-bengali text-xs text-gold-200/85">
                  বিনীত: {weddingConfig.groom.fatherBengali} ও {weddingConfig.groom.motherBengali}
                </p>
              </div>

              <div className="relative z-10 space-y-1">
                <p className="font-sans text-xs uppercase tracking-[0.24em] text-gold-200">
                  {weddingConfig.wedding.displayDate}
                </p>
                <p className="font-serif text-sm italic text-cream/80">
                  {weddingConfig.wedding.venue}
                </p>
                <p className="pt-2 font-sans text-[10px] uppercase tracking-[0.26em] text-gold-300/70">
                  Tap to flip card ↻
                </p>
              </div>
            </div>

            {/* BACK FACE */}
            <div
              style={{ transform: 'rotateY(180deg)' }}
              className="backface-hidden ivory-parchment absolute inset-0 flex flex-col items-center justify-between overflow-hidden rounded-[22px] border-2 border-gold-400/85 p-5 text-center text-espresso shadow-royal sm:rounded-[26px] sm:p-9"
            >
              <div className="pointer-events-none absolute inset-2 rounded-[16px] border border-maroon-700/35 sm:inset-2.5 sm:rounded-[18px]" />
              <OrnateCorner className="pointer-events-none absolute left-3 top-3 h-8 w-8 text-maroon-700/65 sm:left-4 sm:top-4 sm:h-10 sm:w-10" />
              <OrnateCorner className="pointer-events-none absolute right-3 top-3 h-8 w-8 rotate-90 text-maroon-700/65 sm:right-4 sm:top-4 sm:h-10 sm:w-10" />
              <OrnateCorner className="pointer-events-none absolute bottom-3 left-3 h-8 w-8 -rotate-90 text-maroon-700/65 sm:bottom-4 sm:left-4 sm:h-10 sm:w-10" />
              <OrnateCorner className="pointer-events-none absolute bottom-3 right-3 h-8 w-8 rotate-180 text-maroon-700/65 sm:bottom-4 sm:right-4 sm:h-10 sm:w-10" />

              <div className="relative z-10 flex flex-col items-center">
                <BrassDiya className="h-7 w-7 text-maroon-700 sm:h-9 sm:w-9" animated={false} />
                <h3 className="mt-1.5 font-bengali text-xl font-bold text-maroon-700 sm:mt-2 sm:text-[1.7rem]">
                  {weddingConfig.invitationText.backHeading}
                </h3>
                <div className="my-2 h-px w-20 bg-gold-500/75 sm:my-3 sm:w-24" />
              </div>

              <div className="relative z-10 space-y-2.5 sm:space-y-4">
                <p className="font-bengali text-[12.5px] leading-[1.78] text-espresso sm:text-base sm:leading-[1.9]">
                  {weddingConfig.invitationText.backBody1}
                </p>
                <p className="font-bengali text-[12.5px] leading-[1.75] text-maroon-700 sm:text-base sm:leading-[1.85]">
                  {weddingConfig.invitationText.backBody2}
                </p>
                <div className="mx-auto h-px w-16 bg-gold-500/60" />
                <div className="space-y-1">
                  <p className="flex flex-col items-center font-display text-base font-semibold leading-snug text-maroon-700 sm:flex-row sm:justify-center sm:gap-1.5 sm:text-lg">
                    <span>{weddingConfig.groom.name}</span>
                    <span className="text-xs italic leading-none text-gold-600 sm:text-base">&amp;</span>
                    <span>{weddingConfig.bride.name}</span>
                  </p>
                  <p className="font-bengali text-xs font-semibold text-maroon-700">
                    {weddingConfig.invitationText.regardsLine}
                  </p>
                  <p className="font-bengali text-[11px] text-espresso/85">
                    {weddingConfig.groom.fatherBengali} ও {weddingConfig.groom.motherBengali}
                  </p>
                  <p className="font-sans text-[10px] text-espresso/75">
                    {weddingConfig.bride.father && weddingConfig.bride.mother
                      ? `Bride's Parents: ${weddingConfig.bride.father} & ${weddingConfig.bride.mother}`
                      : `In union with: ${weddingConfig.bride.familyName} (${weddingConfig.bride.familyNameBengali})`}
                  </p>
                </div>
              </div>

              <div className="relative z-10 space-y-1 pt-2">
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-maroon-700">
                  {weddingConfig.wedding.displayDate} · {weddingConfig.wedding.time} IST
                </p>
                <p className="font-serif text-xs italic text-espresso/80">
                  {weddingConfig.wedding.venue}, Haripal, Hooghly
                </p>
              </div>
            </div>
          </motion.div>

          {/* Interactive Action Controls */}
          <div className="mt-8 flex w-full flex-col items-stretch justify-center gap-2.5 sm:mt-10 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
            <button
              type="button"
              onClick={() => setFlipped((prev) => !prev)}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-gold-300/65 bg-maroon-900/75 px-5 py-2.5 font-sans text-xs font-medium uppercase tracking-[0.2em] text-gold-100 transition hover:border-gold-200 hover:bg-maroon-800"
            >
              <RotateCw className="h-3.5 w-3.5" />
              {flipped ? 'View Front' : 'Flip Card'}
            </button>

            <button
              type="button"
              onClick={() => void handleDownload()}
              disabled={downloading}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-gold-300/80 bg-gold-400 px-6 py-2.5 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-maroon-950 shadow-goldGlow transition hover:bg-gold-200 disabled:opacity-65"
            >
              <Download className="h-3.5 w-3.5" />
              {downloading ? 'Preparing PDF...' : 'Download Invitation'}
            </button>

            <button
              type="button"
              onClick={() => void handleShare()}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-gold-400/55 bg-maroon-950/75 px-5 py-2.5 font-sans text-xs font-medium uppercase tracking-[0.2em] text-gold-100 transition hover:border-gold-200 hover:bg-maroon-800"
            >
              <Share2 className="h-3.5 w-3.5" />
              Share Invitation
            </button>
          </div>

          {toast && (
            <p className="mt-4 rounded-full border border-gold-400/40 bg-maroon-950/90 px-4 py-1.5 font-sans text-xs text-gold-200">
              {toast}
            </p>
          )}
        </div>
      </div>

      {/* Off-screen Printable Royal Invitation Template for Client-side PDF Generation */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -left-[9999px] top-0"
      >
        <div
          ref={printableRef}
          style={{
            width: '794px',
            minHeight: '1123px',
            padding: '54px',
            background:
              'radial-gradient(circle at 50% 25%, #7B1121 0%, #4E0914 48%, #260308 100%)',
            color: '#FFF8EA',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
            border: '10px solid #C6A15B',
            boxSizing: 'border-box',
          }}
        >
          <div
            style={{
              width: '100%',
              flex: 1,
              border: '2px solid rgba(198,161,91,0.75)',
              borderRadius: '18px',
              padding: '48px 44px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxSizing: 'border-box',
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: "'Noto Serif Bengali', Georgia, serif",
                  fontSize: '20px',
                  color: '#EED9A5',
                  marginBottom: '12px',
                  letterSpacing: '0.1em',
                }}
              >
                ॥ প্রজাপতয়ে নমঃ ॥
              </p>
              <h1
                style={{
                  fontFamily: "'Noto Serif Bengali', Georgia, serif",
                  fontSize: '52px',
                  fontWeight: 700,
                  color: '#F2DFA9',
                  margin: '8px 0',
                }}
              >
                {weddingConfig.invitationText.backHeading}
              </h1>
              <div
                style={{
                  width: '180px',
                  height: '2px',
                  background: '#C6A15B',
                  margin: '20px auto',
                }}
              />
            </div>

            <div style={{ maxWidth: '580px' }}>
              <p
                style={{
                  fontFamily: "'Noto Serif Bengali', Georgia, serif",
                  fontSize: '22px',
                  lineHeight: 1.9,
                  color: '#FFF8EA',
                  marginBottom: '20px',
                }}
              >
                {weddingConfig.invitationText.backBody1}
              </p>
              <p
                style={{
                  fontFamily: "'Noto Serif Bengali', Georgia, serif",
                  fontSize: '20px',
                  lineHeight: 1.8,
                  color: '#EED9A5',
                }}
              >
                {weddingConfig.invitationText.backBody2}
              </p>
            </div>

            <div style={{ margin: '28px 0' }}>
              <p
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: '46px',
                  fontWeight: 700,
                  color: '#FFF8EA',
                  margin: 0,
                }}
              >
                {weddingConfig.groom.name}
              </p>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: '30px',
                  color: '#EED9A5',
                  fontStyle: 'italic',
                  margin: '8px 0',
                }}
              >
                &amp;
              </p>
              <p
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: '46px',
                  fontWeight: 700,
                  color: '#FFF8EA',
                  margin: 0,
                }}
              >
                {weddingConfig.bride.name}
              </p>
              <p
                style={{
                  fontFamily: "'Noto Serif Bengali', Georgia, serif",
                  fontSize: '18px',
                  color: '#F2DFA9',
                  marginTop: '20px',
                }}
              >
                {weddingConfig.invitationText.regardsLine}
              </p>
              <p
                style={{
                  fontFamily: "'Noto Serif Bengali', Georgia, serif",
                  fontSize: '16px',
                  color: '#FFF8EA',
                  marginTop: '8px',
                }}
              >
                {weddingConfig.groom.fatherBengali} ও {weddingConfig.groom.motherBengali}
              </p>
              <p
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontSize: '13px',
                  color: '#EED9A5',
                  marginTop: '8px',
                  letterSpacing: '0.05em',
                }}
              >
                {weddingConfig.bride.father && weddingConfig.bride.mother
                  ? `Bride's Family: ${weddingConfig.bride.father} & ${weddingConfig.bride.mother}`
                  : `In union with: ${weddingConfig.bride.familyName} (${weddingConfig.bride.familyNameBengali})`}
              </p>
            </div>

            <div
              style={{
                borderTop: '1px solid rgba(198,161,91,0.55)',
                paddingTop: '24px',
                width: '100%',
              }}
            >
              <p
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: '26px',
                  color: '#F2DFA9',
                  margin: '0 0 6px',
                }}
              >
                {weddingConfig.wedding.displayDate}
              </p>
              <p
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontSize: '16px',
                  color: '#F4EBDD',
                  margin: '0 0 6px',
                }}
              >
                {weddingConfig.wedding.displayTime}
              </p>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: '22px',
                  fontStyle: 'italic',
                  color: '#EED9A5',
                  margin: '0 0 4px',
                }}
              >
                {weddingConfig.wedding.venue}
              </p>
              <p
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontSize: '13px',
                  color: 'rgba(244,235,221,0.8)',
                  margin: 0,
                }}
              >
                {weddingConfig.wedding.address}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
