import { useCallback, useEffect, useRef, useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';

const SESSION_PREF_KEY = 'bengali_wedding_audio_pref_v2';

interface StoredPref {
  muted: boolean;
  volume: number;
}

function loadSessionPref(): StoredPref {
  try {
    const raw = window.sessionStorage.getItem(SESSION_PREF_KEY);
    if (!raw) return { muted: false, volume: weddingConfig.audio.defaultVolume };
    const parsed = JSON.parse(raw) as Partial<StoredPref>;
    return {
      muted: Boolean(parsed.muted),
      volume:
        typeof parsed.volume === 'number'
          ? Math.max(0, Math.min(1, parsed.volume))
          : weddingConfig.audio.defaultVolume,
    };
  } catch {
    return { muted: false, volume: weddingConfig.audio.defaultVolume };
  }
}

function saveSessionPref(pref: StoredPref) {
  try {
    window.sessionStorage.setItem(SESSION_PREF_KEY, JSON.stringify(pref));
  } catch {
    // sessionStorage may be blocked in strict privacy modes
  }
}

/**
 * Plays a rich, resonant double-chime brass temple bell using Web Audio API.
 */
function synthesizeWeddingBell(ctx: AudioContext, masterVolume = 0.65) {
  const strike = (startOffset: number, gainScale: number, baseFreq: number) => {
    const t0 = ctx.currentTime + startOffset;
    const partials = [
      { freq: baseFreq, gain: 0.45, decay: 3.4 },
      { freq: baseFreq * 1.006, gain: 0.28, decay: 3.1 }, // warm brass beating shimmer
      { freq: baseFreq * 2.0, gain: 0.24, decay: 2.3 },
      { freq: baseFreq * 2.756, gain: 0.14, decay: 1.6 },
      { freq: baseFreq * 4.0, gain: 0.08, decay: 1.2 },
    ];

    partials.forEach(({ freq, gain, decay }) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(gain * masterVolume * gainScale, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + decay);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + decay + 0.08);
    });
  };

  // Grand primary temple bell + slightly higher harmonious echo chime
  strike(0, 1.0, 528);
  strike(0.42, 0.55, 659.25);
}

/**
 * Plays a rich, majestic, deeply resonant Bengali Shankha (conch shell) blessing call.
 */
function synthesizeShankha(ctx: AudioContext, masterVolume = 0.65) {
  const now = ctx.currentTime;
  const fundamental = ctx.createOscillator();
  const secondHarm = ctx.createOscillator();
  const fifth = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const warmth = ctx.createBiquadFilter();
  const g = ctx.createGain();

  // Classic sacred rising-sustained conch pitch contour
  fundamental.type = 'sawtooth';
  fundamental.frequency.setValueAtTime(268, now);
  fundamental.frequency.exponentialRampToValueAtTime(298, now + 0.72);
  fundamental.frequency.setValueAtTime(296, now + 2.8);
  fundamental.frequency.exponentialRampToValueAtTime(274, now + 4.1);

  secondHarm.type = 'triangle';
  secondHarm.frequency.setValueAtTime(536, now);
  secondHarm.frequency.exponentialRampToValueAtTime(596, now + 0.72);
  secondHarm.frequency.setValueAtTime(592, now + 2.8);
  secondHarm.frequency.exponentialRampToValueAtTime(548, now + 4.1);

  fifth.type = 'sine';
  fifth.frequency.setValueAtTime(402, now);
  fifth.frequency.exponentialRampToValueAtTime(447, now + 0.72);
  fifth.frequency.setValueAtTime(444, now + 2.8);
  fifth.frequency.exponentialRampToValueAtTime(411, now + 4.1);

  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(640, now);
  filter.Q.setValueAtTime(1.85, now);

  warmth.type = 'lowpass';
  warmth.frequency.setValueAtTime(1550, now);

  g.gain.setValueAtTime(0.0001, now);
  g.gain.exponentialRampToValueAtTime(0.46 * masterVolume, now + 0.52);
  g.gain.setValueAtTime(0.42 * masterVolume, now + 2.5);
  g.gain.exponentialRampToValueAtTime(0.0001, now + 4.25);

  fundamental.connect(filter);
  secondHarm.connect(filter);
  fifth.connect(warmth);
  filter.connect(warmth);
  warmth.connect(g);
  g.connect(ctx.destination);

  fundamental.start(now);
  secondHarm.start(now);
  fifth.start(now);
  fundamental.stop(now + 4.35);
  secondHarm.stop(now + 4.35);
  fifth.stop(now + 4.35);
}

/**
 * Gentle Raag Yaman Shehnai-inspired synthesizer fallback.
 * Runs only if /audio/bengali-shehnai.mp3 is not present or cannot play.
 */
class ShehnaiSynth {
  private ctx: AudioContext;
  private masterGain: GainNode;
  private droneOscs: OscillatorNode[] = [];
  private timer: number | null = null;
  private step = 0;
  private running = false;

  // Raag Yaman inspired auspicious phrase in Hz (Ni-Re-Ga-Ma#-Pa-Dha-Ni-Sa)
  private readonly melody = [
    { f: 246.94, d: 1.4 }, // Ni
    { f: 293.66, d: 1.6 }, // Re
    { f: 329.63, d: 2.0 }, // Ga
    { f: 369.99, d: 1.3 }, // Ma#
    { f: 392.0, d: 2.2 }, // Pa
    { f: 369.99, d: 1.1 }, // Ma#
    { f: 329.63, d: 1.8 }, // Ga
    { f: 293.66, d: 1.6 }, // Re
    { f: 261.63, d: 2.4 }, // Sa
    { f: 0, d: 0.9 }, // breath pause
    { f: 329.63, d: 1.4 }, // Ga
    { f: 369.99, d: 1.2 }, // Ma#
    { f: 440.0, d: 2.0 }, // Dha
    { f: 493.88, d: 2.2 }, // Ni
    { f: 523.25, d: 2.6 }, // Sa'
    { f: 493.88, d: 1.4 }, // Ni
    { f: 440.0, d: 1.6 }, // Dha
    { f: 392.0, d: 2.1 }, // Pa
    { f: 369.99, d: 1.3 }, // Ma#
    { f: 329.63, d: 2.2 }, // Ga
    { f: 293.66, d: 1.6 }, // Re
    { f: 261.63, d: 3.0 }, // Sa
    { f: 0, d: 1.2 }, // gentle pause
  ];

  constructor(ctx: AudioContext, initialVolume: number) {
    this.ctx = ctx;
    this.masterGain = ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    this.masterGain.connect(ctx.destination);
    this.setVolume(initialVolume, true);
  }

  setVolume(vol: number, immediate = false) {
    const target = Math.max(0.0001, vol * 0.48);
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    if (immediate) {
      this.masterGain.gain.setValueAtTime(target, now);
    } else {
      this.masterGain.gain.linearRampToValueAtTime(target, now + 0.25);
    }
  }

  start(volume: number) {
    if (this.running) return;
    this.running = true;

    const now = this.ctx.currentTime;
    this.masterGain.gain.setValueAtTime(0.0001, now);
    this.masterGain.gain.linearRampToValueAtTime(Math.max(0.0001, volume * 0.48), now + 1.0);

    // Subtle warm tanpura drone (Sa & Pa)
    const droneFreqs = [130.81, 196.0, 261.63];
    this.droneOscs = droneFreqs.map((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      osc.type = idx === 2 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(420, now);
      g.gain.setValueAtTime(idx === 0 ? 0.14 : 0.06, now);
      osc.connect(filter);
      filter.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      return osc;
    });

    this.playNextNote();
  }

  private playNextNote() {
    if (!this.running) return;
    const note = this.melody[this.step % this.melody.length];
    this.step += 1;

    if (note.f > 0) {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const vibrato = this.ctx.createOscillator();
      const vibratoGain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();
      const noteGain = this.ctx.createGain();

      // Warm double-reed shehnai approximation
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(note.f * 0.992, now);
      osc.frequency.exponentialRampToValueAtTime(note.f, now + 0.16);

      vibrato.type = 'sine';
      vibrato.frequency.setValueAtTime(5.2, now);
      vibratoGain.gain.setValueAtTime(note.f * 0.012, now);
      vibrato.connect(vibratoGain);
      vibratoGain.connect(osc.frequency);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(note.f * 2.4, now);
      filter.Q.setValueAtTime(2.2, now);

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.linearRampToValueAtTime(0.32, now + 0.22);
      noteGain.gain.setValueAtTime(0.28, now + Math.max(0.25, note.d - 0.35));
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + note.d + 0.18);

      osc.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(this.masterGain);

      osc.start(now);
      vibrato.start(now);
      osc.stop(now + note.d + 0.25);
      vibrato.stop(now + note.d + 0.25);
    }

    this.timer = window.setTimeout(() => this.playNextNote(), note.d * 1000);
  }

  stop() {
    this.running = false;
    if (this.timer !== null) {
      window.clearTimeout(this.timer);
      this.timer = null;
    }
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.45);
    this.droneOscs.forEach((osc) => {
      try {
        osc.stop(now + 0.5);
      } catch {
        // already stopped
      }
    });
    this.droneOscs = [];
  }
}

export interface AudioController {
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  usingSynthFallback: boolean;
  hasInteracted: boolean;
  startWithInteraction: () => Promise<void>;
  togglePlay: () => Promise<void>;
  toggleMute: () => void;
  setVolume: (value: number) => void;
  playWeddingBell: () => void;
  playShankha: () => void;
}

export function useAudio(): AudioController {
  const initialPref = loadSessionPref();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(initialPref.muted);
  const [volume, setVolumeState] = useState(initialPref.volume);
  const [usingSynthFallback, setUsingSynthFallback] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const synthRef = useRef<ShehnaiSynth | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const fallbackRef = useRef(false);

  const ensureAudioContext = useCallback(() => {
    if (typeof window === 'undefined') return null;
    if (!ctxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        ctxRef.current = new AudioCtx();
      }
    }
    if (ctxRef.current && ctxRef.current.state === 'suspended') {
      void ctxRef.current.resume().catch(() => undefined);
    }
    return ctxRef.current;
  }, []);

  const fadeHtmlAudio = useCallback((el: HTMLAudioElement, targetVol: number, durationMs = 900) => {
    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
    const startVol = el.volume;
    const steps = 18;
    let step = 0;
    const delta = (targetVol - startVol) / steps;
    fadeTimerRef.current = window.setInterval(() => {
      step += 1;
      const next = Math.max(0, Math.min(1, startVol + delta * step));
      el.volume = next;
      if (step >= steps) {
        if (fadeTimerRef.current !== null) {
          window.clearInterval(fadeTimerRef.current);
          fadeTimerRef.current = null;
        }
        el.volume = targetVol;
      }
    }, durationMs / steps);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !weddingConfig.audio.enabled) return;
    const el = new Audio(weddingConfig.audio.shehnai);
    el.loop = true;
    // Start with metadata so the 5.5 MB MP3 never competes with the hero image on load
    el.preload = 'metadata';
    el.volume = isMuted ? 0 : volume;
    audioRef.current = el;

    // Quietly buffer the MP3 only after the page & hero image finish loading
    const beginBgBuffer = () => {
      el.preload = 'auto';
      el.load();
    };
    if (document.readyState === 'complete') {
      window.setTimeout(beginBgBuffer, 600);
    } else {
      window.addEventListener('load', beginBgBuffer, { once: true });
    }

    const handleError = () => {
      fallbackRef.current = true;
      setUsingSynthFallback(true);
    };
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    el.addEventListener('error', handleError);
    el.addEventListener('play', handlePlay);
    el.addEventListener('pause', handlePause);

    return () => {
      window.removeEventListener('load', beginBgBuffer);
      el.removeEventListener('error', handleError);
      el.removeEventListener('play', handlePlay);
      el.removeEventListener('pause', handlePause);
      el.pause();
      if (fadeTimerRef.current !== null) {
        window.clearInterval(fadeTimerRef.current);
      }
      if (synthRef.current) {
        synthRef.current.stop();
        synthRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    saveSessionPref({ muted: isMuted, volume });
    const effectiveVol = isMuted ? 0 : volume;
    if (fallbackRef.current && synthRef.current && isPlaying) {
      synthRef.current.setVolume(effectiveVol);
    } else if (audioRef.current) {
      audioRef.current.muted = isMuted;
      audioRef.current.volume = effectiveVol;
    }
  }, [isMuted, volume, isPlaying]);

  const startSynth = useCallback(
    (vol: number) => {
      const ctx = ensureAudioContext();
      if (!ctx) return;
      if (!synthRef.current) {
        synthRef.current = new ShehnaiSynth(ctx, vol);
      }
      synthRef.current.start(vol);
      fallbackRef.current = true;
      setUsingSynthFallback(true);
      setIsPlaying(true);
    },
    [ensureAudioContext]
  );

  const startPlayback = useCallback(async () => {
    if (!weddingConfig.audio.enabled) return;
    setHasInteracted(true);
    const effectiveVol = isMuted ? 0 : volume;

    if (fallbackRef.current) {
      startSynth(effectiveVol);
      return;
    }

    const el = audioRef.current;
    if (!el) {
      startSynth(effectiveVol);
      return;
    }

    // Cancel any previous fade timer so volume applies immediately on click
    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }

    try {
      // Set volume synchronously inside the click gesture for iOS Safari / Android reliability
      el.muted = isMuted;
      el.volume = effectiveVol;
      if (!hasInteracted && el.currentTime > 0) {
        el.currentTime = 0;
      }
      const playPromise = el.play();
      if (playPromise !== undefined) {
        await playPromise;
      }
      setIsPlaying(true);
    } catch {
      // Only switch to synth fallback if the audio file itself failed to load (error event).
      // Otherwise leave fallbackRef=false so the next tap retries the real MP3 cleanly.
      if (fallbackRef.current) {
        startSynth(effectiveVol);
      } else {
        setIsPlaying(false);
      }
    }
  }, [hasInteracted, isMuted, startSynth, volume]);

  const pausePlayback = useCallback(() => {
    if (fallbackRef.current && synthRef.current) {
      synthRef.current.stop();
      setIsPlaying(false);
      return;
    }
    const el = audioRef.current;
    if (el) {
      fadeHtmlAudio(el, 0, 420);
      window.setTimeout(() => el.pause(), 440);
    }
    setIsPlaying(false);
  }, [fadeHtmlAudio]);

  const startWithInteraction = useCallback(async () => {
    if (isPlaying) return;
    await startPlayback();
  }, [isPlaying, startPlayback]);

  const togglePlay = useCallback(async () => {
    if (isPlaying) {
      pausePlayback();
    } else {
      await startPlayback();
    }
  }, [isPlaying, pausePlayback, startPlayback]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const setVolume = useCallback((value: number) => {
    const clamped = Math.max(0, Math.min(1, value));
    setVolumeState(clamped);
    if (clamped > 0 && isMuted) {
      setIsMuted(false);
    }
  }, [isMuted]);

  const playWeddingBell = useCallback(() => {
    const ctx = ensureAudioContext();
    if (!ctx || isMuted) return;
    synthesizeWeddingBell(ctx, Math.max(0.35, volume * 0.78));
  }, [ensureAudioContext, isMuted, volume]);

  const playShankha = useCallback(() => {
    const ctx = ensureAudioContext();
    if (!ctx || isMuted) return;
    synthesizeShankha(ctx, Math.max(0.35, volume * 0.8));
  }, [ensureAudioContext, isMuted, volume]);

  return {
    isPlaying,
    isMuted,
    volume,
    usingSynthFallback,
    hasInteracted,
    startWithInteraction,
    togglePlay,
    toggleMute,
    setVolume,
    playWeddingBell,
    playShankha,
  };
}
