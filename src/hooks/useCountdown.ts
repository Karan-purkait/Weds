import { useEffect, useMemo, useState } from 'react';

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

/**
 * Calculates target wedding timestamp strictly in Asia/Kolkata (+05:30).
 * Works accurately regardless of the visitor's local browser timezone.
 */
function getKolkataTimestamp(dateStr: string, timeStr: string): number {
  const cleanDate = dateStr.trim();
  const cleanTime = (timeStr || '00:00').trim();
  const parsed = Date.parse(`${cleanDate}T${cleanTime}:00+05:30`);
  if (Number.isNaN(parsed)) {
    return Date.now();
  }
  return parsed;
}

function computeRemaining(targetMs: number): CountdownState {
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isComplete: false };
}

export function useCountdown(dateStr: string, timeStr: string): CountdownState {
  const targetMs = useMemo(() => getKolkataTimestamp(dateStr, timeStr), [dateStr, timeStr]);
  const [state, setState] = useState<CountdownState>(() => computeRemaining(targetMs));

  useEffect(() => {
    setState(computeRemaining(targetMs));
    const interval = window.setInterval(() => {
      setState(computeRemaining(targetMs));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [targetMs]);

  return state;
}
