'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

interface Testimonial {
  quote: string;
  name: string;
  context: string;
  journey: string;
  src: string;
  alt: string;
}

const TESTIMONIALS: Testimonial[] = [
{
  quote: 'We\'ve traveled for thirty years. Odysseia found us a house on Milos that felt like it had been waiting for us. No pool, no concierge, no WiFi in the kitchen. A boat at the bottom of the path. That was enough — it was everything.',
  name: 'Catherine & Robert Ashford',
  context: 'London',
  journey: 'Milos · Private Villa · September 2025',
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_1d92c6bd9-1772145922298.png",
  alt: 'Portrait of a woman with silver hair smiling warmly'
},
{
  quote: 'My CEO mentioned Milos once, three years ago, in passing. Odysseia remembered. The anniversary trip they built around that single word was the most thoughtful piece of travel I\'ve ever had to execute. My name was on nothing. His was on everything.',
  name: 'Priya Mehta',
  context: 'Executive Assistant, Mumbai',
  journey: 'Milos & Folegandros · Anniversary · June 2025',
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_1f00c2e65-1763301064156.png",
  alt: 'Portrait of a South Asian woman in professional attire'
},
{
  quote: 'Four generations. Eleven people. One villa on Sifnos for ten days. I was certain something would go wrong. Nothing did. The grandchildren still talk about the octopus the captain pulled up off the back of the boat and cooked on the beach.',
  name: 'James & Elena Papadimitriou',
  context: 'Melbourne',
  journey: 'Sifnos Multi-Gen Reunion · August 2025',
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_1863021f3-1763296743090.png",
  alt: 'Portrait of a man with a warm smile and grey temples'
}];


const TestimonialsSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-up').forEach((el, i) => {
              (el as HTMLElement).style.animationDelay = `${i * 0.15}s`;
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
      ref={sectionRef}
      className="py-28 relative"
      style={{ background: 'var(--aegean-deep)' }}>
      
      {/* Top accent */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 h-px"
        style={{ width: '80%', background: 'linear-gradient(to right, transparent, rgba(138,122,91,0.4), transparent)' }} />
      

      <div className="max-w-6xl mx-auto px-8">
        {/* Header */}
        <div className="mb-20 text-center">
          <p className="reveal-up text-xs tracking-widest uppercase mb-4" style={{ color: 'var(--brass)', letterSpacing: '0.35em' }}>
            In Their Words
          </p>
          <h2
            className="reveal-up font-fraunces text-4xl md:text-5xl font-light leading-tight"
            style={{ color: 'var(--linen)' }}>
            
            The ones who came back<br />
            <span className="italic" style={{ color: 'rgba(245,240,232,0.5)' }}>to tell us about it.</span>
          </h2>
        </div>

        {/* Testimonial cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, index) =>
          <div
            key={index}
            className="reveal-up spotlight-card rounded-sm"
            style={{
              '--mouse-x': '50%',
              '--mouse-y': '50%',
              background: 'rgba(245,240,232,0.03)',
              border: '1px solid rgba(138,122,91,0.2)',
              padding: '2rem'
            } as React.CSSProperties}>
            
              {/* Quote mark */}
              <div
              className="font-fraunces text-6xl font-light leading-none mb-4 -mt-2"
              style={{ color: 'rgba(138,122,91,0.3)' }}>
              
                "
              </div>

              <p
              className="font-fraunces text-base md:text-lg font-light italic leading-relaxed mb-8"
              style={{ color: 'rgba(245,240,232,0.8)' }}>
              
                {t.quote}
              </p>

              <hr className="brass-rule mb-6" />

              {/* Attribution */}
              <div className="flex items-center gap-4">
                <div className="relative w-10 h-10 rounded-sm overflow-hidden flex-shrink-0">
                  <AppImage
                  src={t.src}
                  alt={t.alt}
                  fill
                  className="object-cover grayscale opacity-70" />
                
                </div>
                <div>
                  <p className="text-sm font-medium" style={{ color: 'var(--linen)' }}>{t.name}</p>
                  <p className="text-xs mt-0.5" style={{ color: 'rgba(245,240,232,0.4)' }}>{t.context}</p>
                </div>
              </div>

              <p
              className="text-xs mt-4 tracking-wide"
              style={{ color: 'var(--brass)', letterSpacing: '0.08em', fontSize: '10px' }}>
              
                {t.journey}
              </p>
            </div>
          )}
        </div>

        {/* Stats row */}
        <div
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 pt-16"
          style={{ borderTop: '1px solid rgba(138,122,91,0.2)' }}>
          
          {[
          { num: '16', label: 'Years Curating Greece', sup: '' },
          { num: '340+', label: 'Journeys Completed', sup: '' },
          { num: '94', label: 'Return Clients', sup: '%' },
          { num: '12', label: 'Islands in Our Network', sup: '' }].
          map((stat, i) =>
          <div key={i} className="reveal-up text-center">
              <p className="font-fraunces text-4xl md:text-5xl font-light mb-2" style={{ color: 'var(--linen)' }}>
                {stat.num}
                {stat.sup && <span className="text-2xl align-top mt-2 inline-block" style={{ color: 'var(--coral)' }}>{stat.sup}</span>}
              </p>
              <p className="text-xs tracking-wide uppercase" style={{ color: 'rgba(138,122,91,0.7)', letterSpacing: '0.15em' }}>{stat.label}</p>
            </div>
          )}
        </div>
      </div>
    </section>);

};

export default TestimonialsSection;