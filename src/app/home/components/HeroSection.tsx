'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

interface HeroSectionProps {
  onReserve: () => void;
  onConcierge: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onReserve, onConcierge }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const handleScroll = () => {
      const scrollY = window.scrollY;
      el.style.transform = `translateY(${scrollY * 0.35}px)`;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative w-full overflow-hidden" style={{ height: '100vh', minHeight: 600 }}>
      {/* Parallax image container */}
      <div
        ref={scrollRef}
        className="absolute inset-0"
        style={{ top: '-15%', bottom: '-15%' }}>
        
        <AppImage
          src="https://img.rocket.new/generatedImages/rocket_gen_img_129c71fcc-1772248797394.png"
          alt="Woman in wide-brimmed hat on whitewashed Santorini balcony overlooking the caldera at golden hour"
          fill
          className="object-cover object-center"
          priority />
        
        {/* Film halation */}
        <div className="halation" />
        {/* Deep gradient overlay — bottom to top, aegean dark */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to top, rgba(7,42,31,0.92) 0%, rgba(7,42,31,0.35) 40%, rgba(7,42,31,0.15) 70%, rgba(7,42,31,0.4) 100%)'
          }} />
        
        {/* Vignette sides */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 80% 100% at 50% 50%, transparent 40%, rgba(7,42,31,0.6) 100%)'
          }} />
        
      </div>

      {/* Vertical beam lines */}
      <div className="absolute inset-0 pointer-events-none z-10 flex justify-between px-16">
        <div className="relative w-px h-full" style={{ background: 'rgba(138,122,91,0.06)' }}>
          <div className="beam" />
        </div>
        <div className="relative w-px h-full hidden md:block" style={{ background: 'rgba(138,122,91,0.06)' }}>
          <div className="beam beam-delay-1" />
        </div>
        <div className="relative w-px h-full" style={{ background: 'rgba(138,122,91,0.06)' }}>
          <div className="beam beam-delay-2" />
        </div>
      </div>

      {/* Content */}
      <div className="absolute inset-0 z-20 flex flex-col justify-between px-8 md:px-16 py-10 md:py-14">
        {/* Top: Logotype */}
        <div className="flex items-center justify-between">
          <div className="hero-logotype tracking-widest" style={{ color: 'rgba(245,240,232,0.9)' }}>
            ODYSSEIA
          </div>
          <div
            className="hidden md:flex items-center gap-2 px-4 py-2 rounded-sm text-xs tracking-widest uppercase"
            style={{
              background: 'rgba(245,240,232,0.08)',
              border: '1px solid rgba(138,122,91,0.25)',
              color: 'rgba(245,240,232,0.55)',
              backdropFilter: 'blur(8px)',
              letterSpacing: '0.18em'
            }}>
            
            <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: 'var(--coral)' }} />
            Private Greece Curation
          </div>
        </div>

        {/* Bottom: Tagline + CTA */}
        <div className="space-y-8 max-w-2xl">
          <div className="space-y-2">
            <p
              className="text-xs tracking-widest uppercase"
              style={{ color: 'var(--brass)', letterSpacing: '0.3em' }}>
              
              Est. 2009 · Athens · Milos · Mani
            </p>
            <h1
              className="hero-tagline leading-snug"
              style={{ color: 'var(--linen)' }}>
              
              "We know the Greece<br />they don't print."
            </h1>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <button
              onClick={onReserve}
              className="px-8 py-4 rounded-sm text-sm font-medium tracking-widest uppercase transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5"
              style={{ background: 'var(--coral)', color: 'var(--linen)', letterSpacing: '0.2em', boxShadow: '0 8px 32px rgba(212,115,106,0.3)' }}>
              
              Reserve This Journey
            </button>
            <button
              onClick={onConcierge}
              className="px-8 py-4 rounded-sm text-sm font-medium tracking-widest uppercase transition-all duration-300 hover:-translate-y-0.5"
              style={{
                background: 'rgba(245,240,232,0.06)',
                border: '1px solid rgba(245,240,232,0.2)',
                color: 'rgba(245,240,232,0.75)',
                letterSpacing: '0.2em',
                backdropFilter: 'blur(8px)'
              }}>
              
              Design Your Own
            </button>
          </div>

          {/* Scroll indicator */}
          <div className="flex items-center gap-3 pt-4">
            <div className="w-6 h-8 rounded-full border flex items-start justify-center pt-1.5" style={{ borderColor: 'rgba(245,240,232,0.2)' }}>
              <div
                className="w-0.5 h-2 rounded-full"
                style={{ background: 'var(--brass)', animation: 'scrollDot 1.8s ease-in-out infinite' }} />
              
            </div>
            <p className="text-xs tracking-widest uppercase" style={{ color: 'rgba(245,240,232,0.35)', letterSpacing: '0.22em' }}>Scroll</p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scrollDot {
          0%, 100% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(8px); opacity: 0.3; }
        }
      `}</style>
    </section>);

};

export default HeroSection;