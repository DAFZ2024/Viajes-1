'use client';

import React, { useEffect, useState } from 'react';

interface FixedBottomBarProps {
  onReserve: () => void;
  onConcierge: () => void;
}

const FixedBottomBar: React.FC<FixedBottomBarProps> = ({ onReserve, onConcierge }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
      setVisible(scrollPercent > 70);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[100] fixed-bottom-bar"
      style={{
        background: 'rgba(7, 42, 31, 0.96)',
        backdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(138,122,91,0.25)',
      }}
    >
      <div className="max-w-4xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--coral)', boxShadow: '0 0 8px rgba(212,115,106,0.6)' }} />
          <p className="text-sm font-fraunces italic font-light" style={{ color: 'rgba(245,240,232,0.75)' }}>
            Ready to find your Greece?
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={onConcierge}
            className="px-6 py-2.5 rounded-sm text-xs font-medium tracking-widest uppercase transition-all duration-300"
            style={{
              background: 'transparent',
              border: '1px solid rgba(138,122,91,0.35)',
              color: 'rgba(245,240,232,0.6)',
              letterSpacing: '0.18em',
            }}
          >
            Design Your Own
          </button>
          <button
            onClick={onReserve}
            className="px-8 py-2.5 rounded-sm text-xs font-medium tracking-widest uppercase transition-all duration-300 hover:opacity-90"
            style={{
              background: 'var(--coral)',
              color: 'var(--linen)',
              letterSpacing: '0.18em',
              boxShadow: '0 4px 20px rgba(212,115,106,0.35)',
            }}
          >
            Reserve This Journey
          </button>
        </div>
      </div>
    </div>
  );
};

export default FixedBottomBar;