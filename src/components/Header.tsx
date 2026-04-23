'use client';

import React, { useEffect, useState } from 'react';
import AppLogo from '@/components/ui/AppLogo';

interface HeaderProps {
  onReserve?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onReserve }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.6);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        visible ? 'nav-visible' : 'nav-hidden'
      }`}
      style={{ background: 'rgba(7, 42, 31, 0.92)', backdropFilter: 'blur(16px)', borderBottom: '1px solid rgba(138,122,91,0.15)' }}
    >
      <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
        <AppLogo
          text="ODYSSEIA"
          size={28}
          className="text-linen hero-logotype tracking-widest"
        />

        <nav className="hidden md:flex items-center gap-10">
          {['Journeys', 'Islands', 'Philosophy', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-xs font-medium tracking-widest uppercase transition-colors duration-300"
              style={{ color: 'rgba(245,240,232,0.55)', letterSpacing: '0.2em' }}
              onMouseEnter={(e) => { (e.target as HTMLElement).style.color = 'rgba(245,240,232,0.95)'; }}
              onMouseLeave={(e) => { (e.target as HTMLElement).style.color = 'rgba(245,240,232,0.55)'; }}
            >
              {item}
            </a>
          ))}
        </nav>

        <button
          onClick={onReserve}
          className="text-xs font-medium tracking-widest uppercase px-6 py-2.5 rounded-sm transition-all duration-300 hover:opacity-90"
          style={{ background: 'var(--coral)', color: 'var(--linen)', letterSpacing: '0.18em' }}
        >
          Reserve
        </button>
      </div>
    </header>
  );
};

export default Header;