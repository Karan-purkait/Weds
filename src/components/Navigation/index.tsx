import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import { LotusMotif } from '../CulturalMotifs';

const NAV_LINKS = [
  { href: '#couple', id: 'couple', label: 'Families', bengali: 'পরিবার পরিচিতি' },
  { href: '#story', id: 'story', label: 'Story', bengali: 'শুভ লগ্নের পথচলা' },
  { href: '#invitation', id: 'invitation', label: 'Card', bengali: 'আমন্ত্রণ পত্র' },
  { href: '#events', id: 'events', label: 'Events', bengali: 'অনুষ্ঠানের সূচি' },
  { href: '#gallery', id: 'gallery', label: 'Gallery', bengali: 'উৎসবের ঝলক' },
  { href: '#venue', id: 'venue', label: 'Venue', bengali: 'প্রীতিভোজের স্থান' },
];

export const Navigation: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track active section while scrolling
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Lock body scroll & close on Escape when mobile drawer is open
  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        style={{
          paddingTop: 'max(0.65rem, env(safe-area-inset-top))',
        }}
        className={`fixed inset-x-0 top-0 z-30 pb-2.5 transition-all duration-300 sm:pb-3 ${
          scrolled
            ? 'border-b border-gold-400/30 bg-maroon-950/94 shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-md'
            : 'bg-gradient-to-b from-maroon-950/88 via-maroon-950/48 to-transparent'
        }`}
      >
        <nav
          aria-label="Primary wedding invitation navigation"
          className="mx-auto flex h-12 max-w-7xl items-center justify-between gap-3 px-4 sm:h-14 sm:px-8"
        >
          {/* Left Brand Monogram */}
          <a
            href="#hero"
            onClick={() => setMenuOpen(false)}
            className="group flex min-w-0 items-center gap-2.5"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold-300/70 bg-maroon-900/80 font-bengali text-sm font-semibold text-gold-200 transition group-hover:bg-gold-400 group-hover:text-maroon-950 sm:h-10 sm:w-10">
              {weddingConfig.groom.initials}
            </span>
            <div className="min-w-0 leading-tight">
              <p className="truncate font-display text-[15px] font-semibold tracking-wide text-ivory sm:text-base">
                {weddingConfig.groom.name.split(' ')[0]} &amp;{' '}
                {weddingConfig.bride.name.split(' ')[0]}
              </p>
              <p className="truncate font-bengali text-[10px] tracking-wider text-gold-300/90">
                {weddingConfig.site.taglineBengali} · ছেলের পক্ষ
              </p>
            </div>
          </a>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`relative font-sans text-[11px] uppercase tracking-[0.24em] transition ${
                      isActive
                        ? 'text-gold-200'
                        : 'text-ivory/85 hover:text-gold-200'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute -bottom-1.5 inset-x-0 h-px bg-gold-300" />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Mobile Hamburger Button (fixed size, crisp alignment, 44px touch target) */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-300/55 bg-maroon-900/80 text-gold-100 shadow-md transition active:scale-95 hover:border-gold-200 hover:bg-maroon-800 lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </header>

      {/* Mobile Slide-In Royal Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Tap-outside dimmed backdrop */}
            <motion.div
              key="nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/65 backdrop-blur-sm lg:hidden"
              aria-hidden="true"
            />

            {/* Right-anchored royal velvet drawer */}
            <motion.aside
              key="nav-drawer"
              initial={{ x: '100%' }}
              animate={{ x: '0%' }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              style={{
                paddingTop: 'max(1rem, env(safe-area-inset-top))',
                paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))',
              }}
              aria-label="Mobile navigation menu"
              className="fixed inset-y-0 right-0 z-50 flex w-[min(84vw,320px)] flex-col border-l border-gold-400/45 bg-gradient-to-b from-maroon-900 via-maroon-950 to-[#180205] px-5 shadow-[0_0_60px_rgba(0,0,0,0.85)] lg:hidden"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-gold-400/25 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-300/70 bg-maroon-900 font-bengali text-sm font-semibold text-gold-200">
                    {weddingConfig.groom.initials}
                  </span>
                  <div className="leading-tight">
                    <p className="font-bengali text-sm font-semibold text-gold-200">
                      {weddingConfig.site.taglineBengali}
                    </p>
                    <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-cream/65">
                      Navigation
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-300/50 bg-maroon-900/75 text-gold-100 transition active:scale-95 hover:bg-gold-400 hover:text-maroon-950"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Drawer Navigation Items */}
              <ul className="mt-4 flex flex-1 flex-col gap-1.5 overflow-y-auto">
                {NAV_LINKS.map((link) => {
                  const isActive = activeId === link.id;
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className={`flex min-h-[54px] items-center justify-between rounded-xl border px-4 py-3 transition ${
                          isActive
                            ? 'border-gold-300/70 bg-gold-400/15 text-gold-100'
                            : 'border-transparent text-ivory/90 hover:border-gold-400/25 hover:bg-maroon-900/60 hover:text-gold-100'
                        }`}
                      >
                        <span className="font-sans text-xs font-semibold uppercase tracking-[0.22em]">
                          {link.label}
                        </span>
                        <span className="font-bengali text-xs text-gold-300/85">
                          {link.bengali}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>

              {/* Drawer Footer Crest */}
              <div className="mt-4 border-t border-gold-400/20 pt-4 text-center">
                <LotusMotif className="mx-auto mb-2 h-6 w-11 text-gold-300/80" />
                <p className="font-display text-base font-semibold text-ivory">
                  {weddingConfig.groom.name.split(' ')[0]} &amp;{' '}
                  {weddingConfig.bride.name.split(' ')[0]}
                </p>
                <p className="mt-0.5 font-sans text-[10px] uppercase tracking-[0.2em] text-gold-200/75">
                  {weddingConfig.wedding.displayDate}
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
