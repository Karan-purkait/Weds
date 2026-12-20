import { weddingConfig } from '../config/weddingConfig';

export function buildShareWhatsAppUrl(): string {
  const url = typeof window !== 'undefined' ? window.location.href : '';
  const text = [
    `With immense joy, the ${weddingConfig.groom.familyName} (ছেলের পক্ষ) invites you to celebrate the wedding of our beloved son ${weddingConfig.groom.name} and ${weddingConfig.bride.name}!`,
    '',
    `Join us on ${weddingConfig.wedding.displayDate} at ${weddingConfig.wedding.venue}.`,
    '',
    `View our wedding invitation here:`,
    url,
  ].join('\n');

  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
