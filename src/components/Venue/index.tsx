import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  Calendar,
  Check,
  Clock,
  Copy,
  Crosshair,
  ExternalLink,
  Loader2,
  MapPin,
  Navigation,
  RotateCcw,
} from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import { BananaLeafAccent, OrnateCorner, SectionHeader } from '../CulturalMotifs';

interface Coords {
  lat: number;
  lng: number;
}

type MapMode = 'interactive' | 'google';

function createVenueIcon() {
  return L.divIcon({
    className: '',
    html: `
      <div style="position:relative;display:flex;flex-direction:column;align-items:center;transform:translate(-50%,-100%);">
        <div style="background:#650D1B;color:#FFF8EA;border:2px solid #E6CA8A;border-radius:9999px;padding:4px 10px;font-family:'Lato',sans-serif;font-size:11px;font-weight:700;white-space:nowrap;box-shadow:0 8px 20px rgba(0,0,0,0.45);margin-bottom:5px;">
          Mohan Kuthir (পুরকাইত বাড়ি)
        </div>
        <div style="width:22px;height:22px;border-radius:9999px 9999px 9999px 0;background:#8B1426;border:3px solid #F2D893;transform:rotate(-45deg);box-shadow:0 6px 14px rgba(0,0,0,0.45);"></div>
      </div>
    `,
    iconSize: [0, 0],
    iconAnchor: [0, 0],
    popupAnchor: [0, -52],
  });
}

function createUserGpsIcon() {
  return L.divIcon({
    className: '',
    html: `
      <div style="position:relative;width:18px;height:18px;transform:translate(-50%,-50%);">
        <span style="position:absolute;inset:-7px;border-radius:9999px;background:rgba(16,185,129,0.28);animation:ping 1.8s cubic-bezier(0,0,0.2,1) infinite;"></span>
        <span style="position:relative;display:block;width:18px;height:18px;border-radius:9999px;background:#10b981;border:3px solid #fff;box-shadow:0 4px 12px rgba(0,0,0,0.4);"></span>
      </div>
    `,
    iconSize: [0, 0],
    iconAnchor: [0, 0],
    popupAnchor: [0, -14],
  });
}

export const Venue: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [copiedCoords, setCopiedCoords] = useState(false);
  const [mode, setMode] = useState<MapMode>('interactive');
  const [locating, setLocating] = useState(false);
  const [locError, setLocError] = useState<string | null>(null);
  const [userCoords, setUserCoords] = useState<Coords | null>(null);
  const [showCurrentOnMap, setShowCurrentOnMap] = useState(false);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const userMarkerRef = useRef<L.Marker | null>(null);

  const venueCoords: Coords = useMemo(
    () => ({
      lat: weddingConfig.wedding.lat,
      lng: weddingConfig.wedding.lng,
    }),
    []
  );

  const activeCoords: Coords = showCurrentOnMap && userCoords ? userCoords : venueCoords;

  const googleEmbedUrl = useMemo(() => {
    if (showCurrentOnMap && userCoords) {
      return `https://maps.google.com/maps?q=${userCoords.lat.toFixed(6)},${userCoords.lng.toFixed(6)}&hl=en&z=16&output=embed`;
    }
    return weddingConfig.wedding.googleMapsEmbedUrl;
  }, [showCurrentOnMap, userCoords]);

  const directionsUrl = useMemo(() => {
    const dest = encodeURIComponent(weddingConfig.wedding.address);
    if (userCoords) {
      return `https://www.google.com/maps/dir/?api=1&origin=${userCoords.lat.toFixed(6)},${userCoords.lng.toFixed(6)}&destination=${dest}`;
    }
    return `https://www.google.com/maps/dir/?api=1&destination=${dest}`;
  }, [userCoords]);

  const openMapsUrl = useMemo(() => {
    if (showCurrentOnMap && userCoords) {
      return `https://www.google.com/maps/search/?api=1&query=${userCoords.lat.toFixed(6)},${userCoords.lng.toFixed(6)}`;
    }
    return weddingConfig.wedding.mapsUrl;
  }, [showCurrentOnMap, userCoords]);

  // Mount native full-bleed Leaflet map (never suffers Chrome iframe clipping!)
  useEffect(() => {
    if (mode !== 'interactive' || !mapContainerRef.current) return;

    const container = mapContainerRef.current;
    const map = L.map(container, {
      center: [activeCoords.lat, activeCoords.lng],
      zoom: 15,
      zoomControl: true,
      scrollWheelZoom: false,
      attributionControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    const venueMarker = L.marker([venueCoords.lat, venueCoords.lng], {
      icon: createVenueIcon(),
    }).addTo(map);
    venueMarker.bindPopup(
      `<div style="font-family:'Lato',sans-serif;line-height:1.45;min-width:170px;">
        <strong style="color:#650D1B;font-size:13px;">${weddingConfig.wedding.venue}</strong><br/>
        <span style="font-size:11.5px;color:#39251E;">${weddingConfig.wedding.address}</span>
      </div>`
    );

    mapRef.current = map;

    // Ensure full-bleed tile coverage after initial layout & live viewport resizes
    const invalidate = () => map.invalidateSize({ animate: false });
    const t1 = window.setTimeout(invalidate, 120);
    const t2 = window.setTimeout(invalidate, 450);

    const ro = new ResizeObserver(() => invalidate());
    ro.observe(container);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      ro.disconnect();
      map.remove();
      mapRef.current = null;
      userMarkerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, venueCoords.lat, venueCoords.lng]);

  // Smoothly update camera & green GPS marker when user location changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map || mode !== 'interactive') return;

    if (userCoords) {
      if (userMarkerRef.current) {
        userMarkerRef.current.setLatLng([userCoords.lat, userCoords.lng]);
      } else {
        userMarkerRef.current = L.marker([userCoords.lat, userCoords.lng], {
          icon: createUserGpsIcon(),
        })
          .addTo(map)
          .bindPopup(
            `<div style="font-family:'Lato',sans-serif;font-size:12px;">
              <strong style="color:#047857;">Your Current Location</strong><br/>
              ${userCoords.lat.toFixed(5)}, ${userCoords.lng.toFixed(5)}
            </div>`
          );
      }
    }

    map.flyTo([activeCoords.lat, activeCoords.lng], showCurrentOnMap ? 16 : 15, {
      duration: 0.9,
    });
  }, [activeCoords.lat, activeCoords.lng, mode, showCurrentOnMap, userCoords]);

  const handleUseCurrentLocation = () => {
    setLocError(null);
    if (!navigator.geolocation) {
      setLocError('Geolocation is not supported on this device or browser.');
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const next: Coords = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        };
        setUserCoords(next);
        setShowCurrentOnMap(true);
        setLocating(false);
      },
      (err) => {
        setLocating(false);
        if (err.code === err.PERMISSION_DENIED) {
          setLocError(
            'Location permission denied. Please allow location access in your browser settings.'
          );
        } else if (err.code === err.POSITION_UNAVAILABLE) {
          setLocError('Unable to detect your GPS location right now. Please try again.');
        } else {
          setLocError('Location request timed out. Please try again.');
        }
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 }
    );
  };

  const handleCopyAddress = async () => {
    const full =
      showCurrentOnMap && userCoords
        ? `${userCoords.lat.toFixed(6)}, ${userCoords.lng.toFixed(6)}`
        : `${weddingConfig.wedding.venue}, ${weddingConfig.wedding.address}`;
    try {
      await navigator.clipboard.writeText(full);
    } catch {
      const input = document.createElement('textarea');
      input.value = full;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    if (showCurrentOnMap && userCoords) {
      setCopiedCoords(true);
      window.setTimeout(() => setCopiedCoords(false), 2600);
    } else {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <section id="venue" className="royal-damask-bg relative py-14 sm:py-28">
      <div className="mx-auto max-w-6xl px-3 sm:px-8">
        <SectionHeader
          eyebrow="Location & Map"
          bengaliTitle="বিবাহের স্থান"
          englishTitle="Wedding Venue & Directions"
          subtitle="View Mohan Kuthir (Purkait House) on the interactive map, or tap Use My Current Location to pin your live GPS location and get turn-by-turn directions."
        />

        <div className="grid w-full grid-cols-1 overflow-hidden rounded-2xl border border-gold-400/55 bg-gradient-to-br from-maroon-800/90 to-maroon-950/95 shadow-[0_24px_70px_-24px_rgba(10,1,3,0.85)] sm:rounded-3xl lg:grid-cols-12">
          {/* Venue Details Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="relative flex flex-col justify-between p-5 sm:p-10 lg:col-span-5"
          >
            <OrnateCorner className="pointer-events-none absolute left-3 top-3 z-10 h-8 w-8 text-gold-300/60 sm:h-10 sm:w-10" />
            <div className="pointer-events-none absolute bottom-2 right-2 opacity-20">
              <BananaLeafAccent className="h-24 w-16 text-gold-300" />
            </div>

            <div className="relative z-10">
              <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-gold-300">
                {showCurrentOnMap && userCoords
                  ? 'Showing Your Current GPS Pin'
                  : 'Principal Ceremony Venue'}
              </p>

              <h3 className="text-gold-foil mt-2 font-display text-2xl font-semibold sm:text-4xl">
                {showCurrentOnMap && userCoords
                  ? 'Your Current Location'
                  : weddingConfig.wedding.venue}
              </h3>

              <div className="mt-5 space-y-3.5 text-sm text-ivory/90 sm:mt-6 sm:space-y-4">
                {showCurrentOnMap && userCoords ? (
                  <div className="flex items-start gap-3 rounded-2xl border border-gold-400/35 bg-maroon-950/65 p-3.5">
                    <Crosshair className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
                    <div className="min-w-0">
                      <p className="font-mono text-xs text-gold-100 sm:text-sm">
                        {userCoords.lat.toFixed(6)}, {userCoords.lng.toFixed(6)}
                      </p>
                      <p className="mt-1 font-sans text-[11px] leading-relaxed text-cream/70">
                        Live location detected from your browser. Copy these coordinates to set
                        your exact venue pin in{' '}
                        <code className="text-gold-200">weddingConfig.ts</code>.
                      </p>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" />
                      <p className="leading-relaxed text-cream/85">
                        {weddingConfig.wedding.address}
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" />
                      <div>
                        <p className="font-medium text-gold-100">
                          {weddingConfig.wedding.displayDate}
                        </p>
                        <p className="font-bengali text-xs text-gold-200/80">
                          {weddingConfig.wedding.displayDateBengali}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" />
                      <div>
                        <p className="text-cream/85">{weddingConfig.wedding.displayTime}</p>
                        <p className="mt-1 font-medium text-gold-100">
                          Wedding Ceremony · {weddingConfig.wedding.receptionDate}
                        </p>
                        <p className="font-bengali text-xs text-gold-200/80">
                          {weddingConfig.wedding.receptionDateBengali}
                        </p>
                      </div>
                    </div>

                    {/* Printed Card Route Guide (পথনির্দেশ) */}
                    <div className="rounded-2xl border border-gold-400/35 bg-maroon-950/65 p-3.5">
                      <p className="font-bengali text-[11px] font-semibold text-gold-200">
                        পথনির্দেশ (How to Reach)
                      </p>
                      <p className="mt-1 font-bengali text-xs leading-relaxed text-ivory/90">
                        {weddingConfig.wedding.directionsNoteBengali}
                      </p>
                      <p className="mt-1 font-sans text-[11px] leading-relaxed text-cream/70">
                        {weddingConfig.wedding.directionsNoteEnglish}
                      </p>
                    </div>
                  </>
                )}
              </div>

              {locError && (
                <p
                  role="alert"
                  className="mt-4 rounded-xl border border-rose-400/50 bg-rose-950/70 px-3.5 py-2 font-sans text-xs text-rose-200"
                >
                  {locError}
                </p>
              )}
            </div>

            <div className="relative z-10 mt-6 flex flex-col gap-2.5 sm:mt-8 sm:gap-3">
              <button
                type="button"
                onClick={handleUseCurrentLocation}
                disabled={locating}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-gold-300/80 bg-gold-400 px-5 py-3 font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-maroon-950 shadow-goldGlow transition hover:bg-gold-200 disabled:opacity-70"
              >
                {locating ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Detecting Location...
                  </>
                ) : (
                  <>
                    <Crosshair className="h-4 w-4" />
                    Use My Current Location
                  </>
                )}
              </button>

              {showCurrentOnMap && userCoords && (
                <button
                  type="button"
                  onClick={() => setShowCurrentOnMap(false)}
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-gold-400/45 bg-maroon-900/75 px-4 py-2 font-sans text-[11px] uppercase tracking-[0.16em] text-gold-200 transition hover:bg-maroon-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Back to Venue Pin
                </button>
              )}

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-gold-400/60 bg-maroon-900/80 px-5 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-100 transition hover:border-gold-200 hover:bg-maroon-800"
              >
                <Navigation className="h-3.5 w-3.5" />
                {userCoords ? 'Directions From My Location' : 'Get Directions'}
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={openMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-gold-400/45 bg-maroon-950/75 px-3 py-2 font-sans text-[10.5px] uppercase tracking-[0.14em] text-gold-100 transition hover:border-gold-200 hover:bg-maroon-800"
                >
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  Open Map
                </a>

                <button
                  type="button"
                  onClick={() => void handleCopyAddress()}
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-gold-400/45 bg-maroon-950/75 px-3 py-2 font-sans text-[10.5px] uppercase tracking-[0.14em] text-gold-100 transition hover:border-gold-200 hover:bg-maroon-800"
                >
                  {copied || copiedCoords ? (
                    <>
                      <Check className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 shrink-0" />
                      {showCurrentOnMap && userCoords ? 'Copy GPS' : 'Copy Address'}
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>

          {/* 100% Flush Native Interactive Map Column (Zero Iframe Clipping!) */}
          <div className="flex w-full min-w-0 flex-col border-t border-gold-400/30 bg-maroon-950 lg:col-span-7 lg:border-l lg:border-t-0">
            <div className="flex flex-col gap-2 border-b border-gold-400/20 bg-maroon-950 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-1.5 text-gold-200/95">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-300" />
                <span className="font-sans text-xs font-medium leading-tight">
                  {showCurrentOnMap && userCoords
                    ? `${userCoords.lat.toFixed(4)}°N, ${userCoords.lng.toFixed(4)}°E`
                    : 'Paschim Gopinathpur, Haripal, Hooghly'}
                </span>
              </div>
              <div className="inline-flex w-fit shrink-0 overflow-hidden rounded-full border border-gold-400/40 bg-maroon-900/70">
                <button
                  type="button"
                  onClick={() => setMode('interactive')}
                  className={`px-3.5 py-1 font-sans text-[10px] uppercase tracking-[0.14em] transition ${
                    mode === 'interactive'
                      ? 'bg-gold-400 font-semibold text-maroon-950'
                      : 'text-gold-200 hover:text-ivory'
                  }`}
                >
                  Map View
                </button>
                <button
                  type="button"
                  onClick={() => setMode('google')}
                  className={`px-3.5 py-1 font-sans text-[10px] uppercase tracking-[0.14em] transition ${
                    mode === 'google'
                      ? 'bg-gold-400 font-semibold text-maroon-950'
                      : 'text-gold-200 hover:text-ivory'
                  }`}
                >
                  Google
                </button>
              </div>
            </div>

            {mode === 'interactive' ? (
              <div
                ref={mapContainerRef}
                aria-label={`Interactive map for ${weddingConfig.wedding.venue}`}
                className="relative z-0 h-[430px] w-full sm:h-[460px] lg:h-full lg:min-h-[540px] lg:flex-1"
              />
            ) : (
              <div className="relative h-[430px] w-full sm:h-[460px] lg:h-full lg:min-h-[540px] lg:flex-1">
                <iframe
                  key={`google-${showCurrentOnMap ? 'gps' : 'venue'}-${activeCoords.lat.toFixed(4)}-${activeCoords.lng.toFixed(4)}`}
                  title={`Google Map for ${weddingConfig.wedding.venue}`}
                  src={googleEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  style={{
                    display: 'block',
                    width: '100%',
                    height: '100%',
                    border: 0,
                    margin: 0,
                    padding: 0,
                  }}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
