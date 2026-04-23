'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface PathCard {
  title: string;
  sub: string;
  body: string;
  details: string[];
  src: string;
  alt: string;
  span: string;
}

const PATHS: PathCard[] = [
{
  title: 'For Couples',
  sub: 'Post-Amalfi. Post-obvious.',
  body: 'You\'ve done the famous coast. You want the island that doesn\'t appear in the magazine spreads — where the only sound at noon is the wind off the Aegean and the only decision is which beach to take the boat to.',
  details: ['Private villa with caldera or sea view', 'Sunset catamaran charter, just the two of you', 'Dinner reservations at tables that don\'t take them'],
  src: "https://images.unsplash.com/photo-1578297925097-8e7f4d6abc7c",
  alt: 'Couple on a private Greek island beach at golden hour',
  span: 'md:col-span-7'
},
{
  title: 'For Families',
  sub: 'Three generations. One memory.',
  body: 'The grandmother can sit in the shade. The teenagers can take the kayaks. The parents can finally have a full glass of wine at dinner. We find the villa that fits all of this without anyone negotiating.',
  details: ['Private villas sleeping 8–16', 'Island-hopping with private ferry transfers', 'Cooking classes, guided snorkel, village walks'],
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_1c9545044-1772248795710.png",
  alt: 'Family gathered around a large outdoor table in a Greek villa courtyard at sunset',
  span: 'md:col-span-5'
},
{
  title: 'For Executive Assistants',
  sub: 'The brief: make it feel effortless.',
  body: 'The anniversary is in six weeks. The CEO has been before — once, years ago, before the children. He mentioned Milos in passing. You need something that feels discovered, not arranged. We\'ve done this before. We\'ll do it again.',
  details: ['Dedicated Odysseia contact, 24/7', 'Fully documented itinerary, your format', 'Contingency plans for every variable'],
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_1660ccc5e-1772248797289.png",
  alt: 'Pristine luxury villa terrace overlooking a calm Greek island bay at dawn',
  span: 'md:col-span-12'
}];


const BespokePaths: React.FC<{onConcierge: () => void;}> = ({ onConcierge }) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-up, .reveal-fade').forEach((el, i) => {
              (el as HTMLElement).style.animationDelay = `${i * 0.1}s`;
              el.classList.add('revealed');
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="py-28 relative"
      style={{ background: 'var(--aegean)' }}>
      
      {/* Ticker above */}
      <div
        className="overflow-hidden mb-20 py-5"
        style={{ borderTop: '1px solid rgba(138,122,91,0.2)', borderBottom: '1px solid rgba(138,122,91,0.2)' }}>
        
        <div className="flex w-max ticker-track">
          {[...Array(2)].map((_, di) =>
          <div key={di} className="flex items-center gap-16 px-8">
              {[
            'Private Villas',
            'Catamaran Charters',
            'Unmarked Tavernas',
            'Island Caïques',
            'Closed-Door Dinners',
            'No Itinerary Without Intention',
            'Bespoke Since 2009'].
            map((item, i) =>
            <div key={i} className="flex items-center gap-4">
                  <span
                className="w-1 h-1 rounded-full flex-shrink-0"
                style={{ background: 'var(--coral)' }} />
              
                  <span
                className="text-xs tracking-widest uppercase whitespace-nowrap font-medium"
                style={{ color: 'rgba(138,122,91,0.7)', letterSpacing: '0.22em' }}>
                
                    {item}
                  </span>
                </div>
            )}
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <div className="mb-16 max-w-xl">
          <p className="reveal-up text-xs tracking-widest uppercase mb-4" style={{ color: 'var(--brass)', letterSpacing: '0.35em' }}>
            Who We Travel With
          </p>
          <h2 className="reveal-up font-fraunces text-4xl md:text-5xl font-light leading-tight" style={{ color: 'var(--linen)' }}>
            Every journey begins<br />
            <span className="italic" style={{ color: 'rgba(245,240,232,0.55)' }}>with a different question.</span>
          </h2>
        </div>

        {/* Path cards grid */}
        <div className="grid md:grid-cols-12 gap-4">
          {PATHS.map((path, index) =>
          <div
            key={index}
            className={`${path.span} reveal-up spotlight-card`}
            style={{ '--mouse-x': '50%', '--mouse-y': '50%' } as React.CSSProperties}>
            
              {index < 2 ?
            // Tall image cards for couples and families
            <div
              className="relative overflow-hidden rounded-sm group"
              style={{ height: 480, border: '1px solid rgba(138,122,91,0.2)' }}>
              
                  <AppImage
                src={path.src}
                alt={path.alt}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105" />
              
                  <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, rgba(7,42,31,0.92) 0%, rgba(7,42,31,0.3) 60%, transparent 100%)' }} />
              
                  <div className="absolute bottom-0 left-0 right-0 p-8 space-y-4">
                    <div>
                      <p className="text-xs tracking-widest uppercase mb-1" style={{ color: 'var(--brass)', letterSpacing: '0.22em' }}>{path.sub}</p>
                      <h3 className="font-fraunces text-2xl font-light" style={{ color: 'var(--linen)' }}>{path.title}</h3>
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: 'rgba(245,240,232,0.65)', fontWeight: 300 }}>{path.body}</p>
                    <ul className="space-y-1.5">
                      {path.details.map((d, di) =>
                  <li key={di} className="flex items-start gap-2.5 text-xs" style={{ color: 'rgba(245,240,232,0.5)' }}>
                          <span className="w-1 h-1 rounded-full flex-shrink-0 mt-1.5" style={{ background: 'var(--brass)' }} />
                          {d}
                        </li>
                  )}
                    </ul>
                  </div>
                </div> :

            // Wide landscape card for executive assistants
            <div
              className="relative overflow-hidden rounded-sm group"
              style={{ border: '1px solid rgba(138,122,91,0.2)' }}>
              
                  <div className="grid md:grid-cols-2">
                    <div className="relative" style={{ height: 360 }}>
                      <AppImage
                    src={path.src}
                    alt={path.alt}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-105" />
                  
                      <div
                    className="absolute inset-0"
                    style={{ background: 'linear-gradient(to right, transparent 60%, rgba(7,42,31,0.95) 100%)' }} />
                  
                    </div>
                    <div
                  className="p-8 md:p-12 flex flex-col justify-center space-y-5"
                  style={{ background: 'rgba(7,42,31,0.6)', backdropFilter: 'blur(8px)' }}>
                  
                      <div>
                        <p className="text-xs tracking-widest uppercase mb-1" style={{ color: 'var(--brass)', letterSpacing: '0.22em' }}>{path.sub}</p>
                        <h3 className="font-fraunces text-2xl md:text-3xl font-light" style={{ color: 'var(--linen)' }}>{path.title}</h3>
                      </div>
                      <p className="text-sm leading-relaxed" style={{ color: 'rgba(245,240,232,0.65)', fontWeight: 300 }}>{path.body}</p>
                      <ul className="space-y-2">
                        {path.details.map((d, di) =>
                    <li key={di} className="flex items-start gap-2.5 text-xs" style={{ color: 'rgba(245,240,232,0.55)' }}>
                            <Icon name="CheckIcon" size={14} style={{ color: 'var(--brass)', flexShrink: 0, marginTop: 2 }} />
                            {d}
                          </li>
                    )}
                      </ul>
                      <button
                    onClick={onConcierge}
                    className="mt-2 text-xs tracking-widest uppercase transition-colors flex items-center gap-2 w-fit"
                    style={{ color: 'var(--coral)', letterSpacing: '0.2em' }}
                    onMouseEnter={(e) => {(e.currentTarget as HTMLElement).style.opacity = '0.75';}}
                    onMouseLeave={(e) => {(e.currentTarget as HTMLElement).style.opacity = '1';}}>
                    
                        Send the brief →
                      </button>
                    </div>
                  </div>
                </div>
            }
            </div>
          )}
        </div>
      </div>
    </section>);

};

export default BespokePaths;