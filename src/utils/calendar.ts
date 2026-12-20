import { WeddingEventItem } from '../config/weddingConfig';

/**
 * Generates an "Add to Google Calendar" URL formatted strictly in IST (Asia/Kolkata -> UTC).
 */
export function buildGoogleCalendarUrl(event: WeddingEventItem): string {
  const startUtc = new Date(`${event.date}T${event.startTime}:00+05:30`);
  const endUtc = new Date(`${event.date}T${event.endTime}:00+05:30`);

  const formatGCal = (d: Date) =>
    d
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}Z$/, 'Z');

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${event.englishTitle} (${event.bengaliTitle})`,
    dates: `${formatGCal(startUtc)}/${formatGCal(endUtc)}`,
    details: `${event.description}\n\nAttire: ${event.attire}`,
    location: `${event.venue}, ${event.address}`,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
