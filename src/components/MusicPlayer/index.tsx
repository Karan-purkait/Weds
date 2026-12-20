import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Music2, Pause, Play, SlidersHorizontal, Volume2, VolumeX, X } from 'lucide-react';
import { AudioController } from '../../hooks/useAudio';
import { weddingConfig } from '../../config/weddingConfig';
import { ShankhaIcon } from '../CulturalMotifs';

interface MusicPlayerProps {
  audio: AudioController;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ audio }) => {
  const [expanded, setExpanded] = useState(false);

  if (!weddingConfig.audio.enabled) return null;

  return (
    <div
      className="fixed right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-7 sm:right-7 sm:gap-3"
      style={{ bottom: 'max(1rem, env(safe-area-inset-bottom))' }}
    >
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            transition={{ duration: 0.25 }}
            className="w-[min(86vw,288px)] rounded-2xl border border-gold-400/55 bg-maroon-950/92 p-4 text-ivory shadow-royal backdrop-blur-md"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-gold-300">
                  <Music2 className="h-3.5 w-3.5 shrink-0" />
                  <p className="truncate font-serif text-sm font-semibold">
                    {weddingConfig.audio.title}
                  </p>
                </div>
                <p className="mt-0.5 truncate font-sans text-[11px] text-cream/65">
                  {audio.usingSynthFallback
                    ? 'Built-in Raag Yaman Shehnai audio'
                    : weddingConfig.audio.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Close music controls"
                className="rounded-full p-1 text-gold-300/75 transition hover:bg-maroon-800 hover:text-ivory"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => void audio.togglePlay()}
                aria-label={audio.isPlaying ? 'Pause wedding music' : 'Play wedding music'}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold-300/70 bg-gold-400/20 text-gold-200 transition hover:bg-gold-400 hover:text-maroon-950"
              >
                {audio.isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
              </button>

              <button
                type="button"
                onClick={audio.toggleMute}
                aria-label={audio.isMuted ? 'Unmute audio' : 'Mute audio'}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold-400/40 bg-maroon-900/70 text-gold-300 transition hover:border-gold-300 hover:text-ivory"
              >
                {audio.isMuted || audio.volume === 0 ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>

              <div className="flex flex-1 items-center gap-2">
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.02}
                  value={audio.isMuted ? 0 : audio.volume}
                  onChange={(e) => audio.setVolume(parseFloat(e.target.value))}
                  aria-label="Music volume"
                  className="gold-slider w-full"
                />
                <span className="w-8 text-right font-sans text-[10px] text-cream/70">
                  {Math.round((audio.isMuted ? 0 : audio.volume) * 100)}%
                </span>
              </div>
            </div>

            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-gold-400/20 pt-3">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={audio.playShankha}
                  className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/40 bg-maroon-900/60 px-2.5 py-1 font-sans text-[10px] uppercase tracking-[0.14em] text-gold-200 transition hover:border-gold-300 hover:bg-maroon-800"
                >
                  <ShankhaIcon className="h-3.5 w-3.5" />
                  Shankha
                </button>
                <button
                  type="button"
                  onClick={audio.playWeddingBell}
                  className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/40 bg-maroon-900/60 px-2.5 py-1 font-sans text-[10px] uppercase tracking-[0.14em] text-gold-200 transition hover:border-gold-300 hover:bg-maroon-800"
                >
                  <Bell className="h-3 w-3" />
                  Bell
                </button>
              </div>
              <span className="font-sans text-[10px] text-cream/55">
                {audio.isPlaying ? 'Looping gently' : 'Paused'}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Circular Floating Control */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-label="Open audio settings"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-400/50 bg-maroon-950/85 text-gold-200 shadow-lg backdrop-blur-md transition hover:border-gold-200 hover:bg-maroon-800"
        >
          <SlidersHorizontal className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={() => void audio.togglePlay()}
          aria-label={audio.isPlaying ? 'Pause background wedding music' : 'Play background wedding music'}
          className="group relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold-300/80 bg-gradient-to-br from-maroon-700 to-maroon-950 text-gold-100 shadow-royal transition hover:scale-105 hover:border-gold-100 sm:h-14 sm:w-14"
        >
          {audio.isPlaying && !audio.isMuted ? (
            <div className="flex h-5 items-end gap-[3px]" aria-hidden="true">
              {[0, 1, 2, 3].map((bar) => (
                <span
                  key={bar}
                  className="sound-bar w-[3px] rounded-full bg-gold-200"
                  style={{
                    height: '18px',
                    animationDelay: `${bar * 0.16}s`,
                  }}
                />
              ))}
            </div>
          ) : (
            <Music2 className="h-5 w-5 text-gold-200" />
          )}

          {audio.isMuted && (
            <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full border border-gold-300 bg-royalred text-ivory">
              <VolumeX className="h-2.5 w-2.5" />
            </span>
          )}
        </button>
      </div>
    </div>
  );
};
