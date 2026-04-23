'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

interface AtmosphereItem {
  src: string;
  alt: string;
  caption: string;
  sub: string;
  align: 'left' | 'right' | 'center';
  overlay: string;
}

const ATMOSPHERE_ITEMS: AtmosphereItem[] = [
{
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_17a964e4f-1772248796586.png",
  alt: 'Hand trailing through brilliant cerulean water from the side of a wooden caïque near Milos, afternoon light',
  caption: 'The water is the color of something you can\'t name until you\'re in it.',
  sub: 'Milos · Private Caïque · Afternoon',
  align: 'right',
  overlay: 'linear-gradient(to right, rgba(7,42,31,0.0) 0%, rgba(7,42,31,0.7) 100%)'
},
{
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_199855c8d-1772248798426.png",
  alt: 'Candlelit courtyard dinner table set for eight beneath a bougainvillea canopy in the Mani, Peloponnese at dusk',
  caption: 'The table was already set. The wine was already cold. No one asked what time you\'d arrive.',
  sub: 'Mani, Peloponnese · Private Courtyard · Dusk',
  align: 'left',
  overlay: 'linear-gradient(to left, rgba(7,42,31,0.0) 0%, rgba(7,42,31,0.75) 100%)'
},
{
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_13e07726b-1772248795676.png",
  alt: 'Whitewashed cliffside chapel no wider than a doorway on a Greek island path, late golden hour',
  caption: 'There is no sign. There never was. The island just knows you\'re supposed to find it.',
  sub: 'Folegandros · Unnamed Chapel · Golden Hour',
  align: 'center',
  overlay: 'linear-gradient(to top, rgba(7,42,31,0.85) 0%, rgba(7,42,31,0.2) 60%, rgba(7,42,31,0.45) 100%)'
},
{
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_146ec33c0-1772248798448.png",
  alt: 'Octopus drying on a clothesline outside a taverna in the Mani at sunset, warm amber light',
  caption: 'The octopus still dries on the line. The menu is written in chalk. The owner\'s grandmother is in the kitchen.',
  sub: 'Mani · Unmarked Taverna · Sunset',
  align: 'right',
  overlay: 'linear-gradient(to right, rgba(7,42,31,0.0) 0%, rgba(7,42,31,0.72) 100%)'
}];


const AtmosphereSection: React.FC = () => {
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-up, .reveal-fade').forEach((el, i) => {
              (el as HTMLElement).style.animationDelay = `${i * 0.15}s`;
              el.classList.add('revealed');
            });
          }
        });
      },
      { threshold: 0.2 }
    );
    itemRefs.current.forEach((ref) => {if (ref) observer.observe(ref);});
    return () => observer.disconnect();
  }, []);

  return (
    <section id="journeys" className="w-full" style={{ background: 'var(--aegean)' }}>
      {/* Section header */}
      <div className="max-w-4xl mx-auto px-8 pt-28 pb-16 text-center">
        <p className="text-xs tracking-widest uppercase mb-4" style={{ color: 'var(--brass)', letterSpacing: '0.35em' }}>
          The Feeling of It
        </p>
        <h2
          className="font-fraunces text-4xl md:text-5xl font-light italic leading-tight"
          style={{ color: 'var(--linen)' }}>
          
          A single Greek day,<br />
          <span style={{ color: 'rgba(245,240,232,0.55)' }}>unfolding in light.</span>
        </h2>
      </div>

      {/* Atmosphere items */}
      <div className="space-y-2">
        {ATMOSPHERE_ITEMS.map((item, index) =>
        <div
          key={index}
          ref={(el) => {itemRefs.current[index] = el;}}
          className="relative overflow-hidden atmos-image"
          style={{ height: 'clamp(480px, 70vh, 760px)' }}>
          
            <div className="atmos-img-inner w-full h-full">
              <AppImage
              src={item.src}
              alt={item.alt}
              fill
              className="object-cover object-center" />
            
            </div>
            {/* Overlay */}
            <div className="absolute inset-0" style={{ background: item.overlay }} />
            {/* Dark bottom always */}
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(7,42,31,0.6) 0%, transparent 40%)' }} />

            {/* Caption */}
            <div
            className={`absolute bottom-0 ${
            item.align === 'right' ? 'right-0 text-right pr-12 md:pr-24 pl-8' :
            item.align === 'left' ? 'left-0 text-left pl-12 md:pl-24 pr-8' : 'left-0 right-0 text-center px-8'} pb-14 max-w-lg ${
            item.align === 'center' ? 'mx-auto' : ''}`}>
            
              <p
              className="reveal-up font-fraunces text-xl md:text-2xl font-light italic leading-relaxed mb-3"
              style={{ color: 'var(--linen)' }}>
              
                {item.caption}
              </p>
              <p
              className="reveal-up text-xs tracking-widest uppercase"
              style={{ color: 'var(--brass)', letterSpacing: '0.22em' }}>
              
                {item.sub}
              </p>
            </div>

            {/* Index number */}
            <div
            className="absolute top-8 left-8 font-fraunces text-5xl font-light"
            style={{ color: 'rgba(138,122,91,0.15)' }}>
            
              0{index + 1}
            </div>
          </div>
        )}
      </div>
    </section>);

};

export default AtmosphereSection;