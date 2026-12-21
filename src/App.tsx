import React, { Suspense, lazy, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { weddingConfig } from './config/weddingConfig';
import { useAudio } from './hooks/useAudio';
import { EnvelopeIntro } from './components/EnvelopeIntro';
import { ThreeBackdrop } from './components/ThreeBackdrop';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { CoupleSection } from './components/CoupleSection';
import { LoveStory } from './components/LoveStory';
import { InvitationCard } from './components/InvitationCard';
import { Countdown } from './components/Countdown';
import { WeddingEvents } from './components/WeddingEvents';
import { Gallery } from './components/Gallery';
import { Footer } from './components/Footer';
import { MusicPlayer } from './components/MusicPlayer';
import { WhatsAppShare } from './components/WhatsAppShare';

const Venue = lazy(() =>
  import('./components/Venue').then((m) => ({ default: m.Venue }))
);

export function App() {
  const [introDone, setIntroDone] = useState(false);
  const audio = useAudio();

  useEffect(() => {
    document.title = weddingConfig.site.seoTitle;
  }, []);

  // Lock body scroll while the 3D envelope opening experience is visible
  useEffect(() => {
    if (!introDone) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [introDone]);

  const handleFirstInteract = () => {
    void audio.startWithInteraction();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-clip bg-maroon-950 text-ivory">
        {/* Main Wedding Website */}
        <main className="relative z-10">
          {introDone && <ThreeBackdrop intensity="ambient" />}
          {introDone && <Navigation />}

          <Hero />
          <CoupleSection />
          <LoveStory />
          <InvitationCard />
          <Countdown />
          <WeddingEvents />
          <Gallery />
          <Suspense fallback={null}>
            <Venue />
          </Suspense>
          <Footer />
        </main>

        {/* Floating Controls (shown after intro finishes) */}
        {introDone && (
          <>
            <WhatsAppShare />
            <MusicPlayer audio={audio} />
          </>
        )}

        {/* Full-screen Cinematic 3D Envelope Opening Experience */}
        {!introDone && (
          <EnvelopeIntro
            onFirstInteract={handleFirstInteract}
            onOpenComplete={() => setIntroDone(true)}
          />
        )}
      </div>
    </MotionConfig>
  );
}

export default App;
