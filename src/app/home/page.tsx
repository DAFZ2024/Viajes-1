'use client';

import React, { useEffect, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import AtmosphereSection from './components/AtmosphereSection';
import ItinerarySection from './components/ItinerarySection';
import BespokePaths from './components/BespokePaths';
import TestimonialsSection from './components/TestimonialsSection';
import FixedBottomBar from './components/FixedBottomBar';
import BookingPanel from './components/BookingPanel';
import ConciergePanel from './components/ConciergePanel';

type PanelState = 'none' | 'booking' | 'concierge';

export default function HomePage() {
  const [panel, setPanel] = useState<PanelState>('none');

  // Spotlight card mouse tracking
  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>('.spotlight-card');
    const handleMouseMove = (e: MouseEvent) => {
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });
    };
    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Lock body scroll when panel open
  useEffect(() => {
    if (panel !== 'none') {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [panel]);

  const openBooking = () => setPanel('booking');
  const openConcierge = () => setPanel('concierge');
  const closePanel = () => setPanel('none');

  return (
    <>
      {/* Film grain overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* Header (appears on scroll) */}
      <Header onReserve={openBooking} />

      <main>
        {/* Hero */}
        <HeroSection onReserve={openBooking} onConcierge={openConcierge} />

        {/* Atmosphere gallery */}
        <AtmosphereSection />

        {/* Curated itinerary */}
        <ItinerarySection onReserve={openBooking} />

        {/* Bespoke paths */}
        <BespokePaths onConcierge={openConcierge} />

        {/* Testimonials */}
        <TestimonialsSection />

        {/* Final CTA section */}
        <section
          className="py-28 text-center relative overflow-hidden"
          style={{ background: 'var(--aegean)' }}
        >
          {/* Background decoration */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(138,122,91,0.06) 0%, transparent 70%)',
            }}
          />

          <div className="relative z-10 max-w-2xl mx-auto px-8 space-y-8">
            <p className="text-xs tracking-widest uppercase" style={{ color: 'var(--brass)', letterSpacing: '0.35em' }}>
              Begin Here
            </p>
            <h2
              className="font-fraunces text-4xl md:text-6xl font-light italic leading-tight"
              style={{ color: 'var(--linen)' }}
            >
              Make them homesick<br />
              <span style={{ color: 'rgba(245,240,232,0.5)' }}>for a place they haven't been.</span>
            </h2>
            <p
              className="text-sm leading-relaxed"
              style={{ color: 'rgba(245,240,232,0.55)', fontWeight: 300 }}
            >
              Every Odysseia journey is built once, for one group, and never repeated exactly.
              We take on 40 journeys a year. Twelve islands. One standard.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button
                onClick={openBooking}
                className="px-10 py-5 rounded-sm text-sm font-medium tracking-widest uppercase transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5"
                style={{
                  background: 'var(--coral)',
                  color: 'var(--linen)',
                  letterSpacing: '0.2em',
                  boxShadow: '0 12px 48px rgba(212,115,106,0.35)',
                }}
              >
                Reserve This Journey
              </button>
              <button
                onClick={openConcierge}
                className="px-10 py-5 rounded-sm text-sm font-medium tracking-widest uppercase transition-all duration-300"
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(138,122,91,0.3)',
                  color: 'rgba(245,240,232,0.65)',
                  letterSpacing: '0.2em',
                }}
              >
                Design Your Own
              </button>
            </div>

            {/* Small trust indicators */}
            <div
              className="flex flex-wrap items-center justify-center gap-8 pt-8"
              style={{ borderTop: '1px solid rgba(138,122,91,0.15)' }}
            >
              {[
                'No auto-responses',
                '24-hour reply guarantee',
                'Fully bespoke — no packages',
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full" style={{ background: 'var(--brass)' }} />
                  <span className="text-xs" style={{ color: 'rgba(245,240,232,0.4)', letterSpacing: '0.08em' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Fixed bottom bar */}
      <FixedBottomBar onReserve={openBooking} onConcierge={openConcierge} />

      {/* Panels */}
      {panel === 'booking' && (
        <BookingPanel
          onClose={closePanel}
          onSwitchToConcierge={() => setPanel('concierge')}
        />
      )}
      {panel === 'concierge' && (
        <ConciergePanel
          onClose={closePanel}
          onSwitchToBooking={() => setPanel('booking')}
        />
      )}
    </>
  );
}