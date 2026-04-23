'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

interface DayEntry {
  day: string;
  island: string;
  title: string;
  body: string;
  thumbnail: string;
  thumbAlt: string;
  rotate: string;
}

const ITINERARY: DayEntry[] = [
{
  day: 'Day One',
  island: 'Athens · Piraeus',
  title: 'The ferry leaves at dusk.',
  body: 'You don\'t fly directly to Milos. That\'s the point. The hydrofoil from Piraeus takes two hours, and the light on the Saronic Gulf at six in the evening is reason enough to take it. A car meets you at the port. The villa key is inside a ceramic pot by the door.',
  thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_138d95808-1772248798776.png",
  thumbAlt: 'Athens port at dusk with ferry lights reflecting on calm water',
  rotate: '-2deg'
},
{
  day: 'Day Two',
  island: 'Milos',
  title: 'The caïque belongs to you until noon.',
  body: 'Gerontas Beach has no road. You reach it by sea, which means most people never reach it. Your captain has been working these waters for thirty years. He knows where the rocks turn violet at nine in the morning. He knows where to anchor so the current carries lunch plates back to the boat.',
  thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_18680e6cb-1772248796758.png",
  thumbAlt: 'Brilliant turquoise water near Milos seen from a wooden boat',
  rotate: '1.5deg'
},
{
  day: 'Day Four',
  island: 'Sifnos',
  title: 'There is a potter in Artemonas.',
  body: 'He doesn\'t have a website. His workshop is the third door past the church with the blue dome that isn\'t the famous one. He makes bowls that look like they\'ve been buried and found. You\'ll want two. They\'ll survive the flight home.',
  thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_1698e362d-1772248795611.png",
  thumbAlt: 'Narrow whitewashed alley in a Greek island village with ceramic pots',
  rotate: '-1.5deg'
},
{
  day: 'Day Six',
  island: 'Folegandros',
  title: 'Dinner at a table you didn\'t book.',
  body: 'Evangelos opens at eight. There is no menu. He asks how many are at the table, goes back into the kitchen, and returns with whatever came off the boat that morning. The wine is from a producer three kilometers away. You will eat for two hours. The bill will feel like a mistake.',
  thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_186b2962f-1772248797368.png",
  thumbAlt: 'Intimate Greek taverna table at night with candlelight and wine',
  rotate: '2deg'
}];


const ItinerarySection: React.FC<{onReserve: () => void;}> = ({ onReserve }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const entryRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-up').forEach((el, i) => {
              (el as HTMLElement).style.animationDelay = `${i * 0.12}s`;
              el.classList.add('revealed');
            });
          }
        });
      },
      { threshold: 0.15 }
    );
    entryRefs.current.forEach((ref) => {if (ref) observer.observe(ref);});
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="islands"
      className="relative py-28"
      style={{ background: 'var(--aegean-deep)' }}>
      
      {/* Background vertical lines */}
      <div className="absolute inset-0 pointer-events-none hidden lg:flex justify-between px-24">
        <div className="w-px h-full" style={{ background: 'rgba(138,122,91,0.06)' }} />
        <div className="w-px h-full" style={{ background: 'rgba(138,122,91,0.06)' }} />
        <div className="w-px h-full" style={{ background: 'rgba(138,122,91,0.06)' }} />
      </div>

      <div className="max-w-5xl mx-auto px-8">
        {/* Section header */}
        <div className="mb-20 max-w-2xl">
          <p className="text-xs tracking-widest uppercase mb-4" style={{ color: 'var(--brass)', letterSpacing: '0.35em' }}>
            Sample Journey · 8 Days
          </p>
          <h2
            className="font-fraunces text-4xl md:text-5xl font-light leading-tight mb-6"
            style={{ color: 'var(--linen)' }}>
            
            The Cyclades,<br />
            <span className="italic" style={{ color: 'rgba(245,240,232,0.6)' }}>written as it happens.</span>
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: 'rgba(245,240,232,0.55)' }}>
            Every Odysseia journey is built from scratch. This is one version. Yours will read differently — because you will.
          </p>
        </div>

        {/* Journal entries */}
        <div className="space-y-0">
          {ITINERARY.map((entry, index) =>
          <div
            key={index}
            ref={(el) => {entryRefs.current[index] = el;}}
            className="relative">
            
              {/* Brass top rule */}
              <div className="brass-rule-thick mb-8" />

              <div className="grid md:grid-cols-12 gap-8 md:gap-12 pb-16">
                {/* Day label */}
                <div className="md:col-span-2">
                  <div className="sticky top-24">
                    <p
                    className="reveal-up font-fraunces text-xs italic mb-1"
                    style={{ color: 'var(--brass)' }}>
                    
                      {entry.day}
                    </p>
                    <p
                    className="reveal-up text-xs tracking-widest uppercase"
                    style={{ color: 'rgba(245,240,232,0.4)', letterSpacing: '0.18em', fontSize: '10px' }}>
                    
                      {entry.island}
                    </p>
                    {/* Timeline dot */}
                    <div className="mt-4 flex items-center gap-2">
                      <div className="timeline-dot" />
                      <div className="h-px flex-1" style={{ background: 'rgba(138,122,91,0.2)' }} />
                    </div>
                  </div>
                </div>

                {/* Body text */}
                <div className="md:col-span-6">
                  <h3
                  className="reveal-up font-fraunces text-2xl md:text-3xl font-light italic mb-5 leading-tight"
                  style={{ color: 'var(--linen)' }}>
                  
                    {entry.title}
                  </h3>
                  <p
                  className="reveal-up text-sm md:text-base leading-loose"
                  style={{ color: 'rgba(245,240,232,0.65)', fontWeight: 300 }}>
                  
                    {entry.body}
                  </p>
                </div>

                {/* Pinned thumbnail */}
                <div className="md:col-span-4 flex items-start justify-center md:justify-end pt-4">
                  <div
                  className="reveal-up relative"
                  style={{
                    transform: `rotate(${entry.rotate})`,
                    transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)'
                  }}
                  onMouseEnter={(e) => {(e.currentTarget as HTMLElement).style.transform = 'rotate(0deg) scale(1.03)';}}
                  onMouseLeave={(e) => {(e.currentTarget as HTMLElement).style.transform = `rotate(${entry.rotate}) scale(1)`;}}>
                  
                    {/* Photo paper border */}
                    <div
                    className="p-2 pb-8"
                    style={{ background: 'var(--linen)', boxShadow: '0 8px 32px rgba(0,0,0,0.35)' }}>
                    
                      <div className="relative overflow-hidden" style={{ width: 180, height: 140 }}>
                        <AppImage
                        src={entry.thumbnail}
                        alt={entry.thumbAlt}
                        fill
                        className="object-cover" />
                      
                      </div>
                    </div>
                    {/* Pin */}
                    <div
                    className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full shadow-md"
                    style={{ background: 'var(--coral)', boxShadow: '0 2px 8px rgba(212,115,106,0.5)' }} />
                  
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Final brass rule + CTA */}
        <div className="brass-rule-thick mb-16" />

        <div className="text-center space-y-6">
          <p
            className="font-fraunces text-lg md:text-xl italic font-light"
            style={{ color: 'rgba(245,240,232,0.6)' }}>
            
            Every journey above was built for someone specific.<br />
            Yours begins with a conversation.
          </p>
          <button
            onClick={onReserve}
            className="inline-flex items-center gap-3 px-10 py-5 rounded-sm text-sm font-medium tracking-widest uppercase transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5"
            style={{
              background: 'var(--coral)',
              color: 'var(--linen)',
              letterSpacing: '0.2em',
              boxShadow: '0 12px 40px rgba(212,115,106,0.3)'
            }}>
            
            Reserve This Journey
          </button>
        </div>
      </div>
    </section>);

};

export default ItinerarySection;