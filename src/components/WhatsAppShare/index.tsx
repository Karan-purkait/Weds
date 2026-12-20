import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildShareWhatsAppUrl } from '../../utils/whatsapp';

export const WhatsAppShare: React.FC = () => {
  const handleShare = () => {
    window.open(buildShareWhatsAppUrl(), '_blank', 'noopener,noreferrer');
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      aria-label="Share this wedding invitation on WhatsApp"
      style={{ bottom: 'max(1rem, env(safe-area-inset-bottom))' }}
      className="group fixed left-4 z-40 inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full border border-gold-400/60 bg-maroon-950/90 text-gold-100 shadow-royal backdrop-blur-md transition duration-300 hover:scale-105 hover:border-gold-200 hover:bg-[#1E6E47] hover:text-white sm:bottom-7 sm:left-7 sm:h-auto sm:w-auto sm:px-4 sm:py-3"
    >
      <MessageCircle className="h-5 w-5 text-emerald-300 transition group-hover:text-white" />
      <span className="hidden font-sans text-xs font-medium uppercase tracking-[0.18em] sm:inline">
        Share
      </span>
    </button>
  );
};
