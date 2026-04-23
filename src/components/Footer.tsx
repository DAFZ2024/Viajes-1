import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

const Footer: React.FC = () => {
  return (
    <footer
      className="border-t"
      style={{ borderColor: 'rgba(138,122,91,0.2)', background: 'var(--aegean-deep)' }}
    >
      <div className="max-w-7xl mx-auto px-8 py-16 flex flex-col md:flex-row items-center justify-between gap-8">
        <AppLogo
          text="ODYSSEIA"
          size={24}
          className="hero-logotype tracking-widest"
          style={{ color: 'rgba(245,240,232,0.5)' }}
        />

        <nav className="flex items-center gap-8 flex-wrap justify-center">
          {[
            { label: 'Journeys', href: '#journeys' },
            { label: 'Islands', href: '#islands' },
            { label: 'Philosophy', href: '#philosophy' },
            { label: 'Privacy', href: '#privacy' },
            { label: 'Terms', href: '#terms' },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium transition-colors duration-300"
              style={{ color: 'rgba(245,240,232,0.4)', letterSpacing: '0.08em' }}
              onMouseEnter={(e) => { (e.target as HTMLElement).style.color = 'rgba(245,240,232,0.85)'; }}
              onMouseLeave={(e) => { (e.target as HTMLElement).style.color = 'rgba(245,240,232,0.4)'; }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="text-xs font-medium" style={{ color: 'rgba(245,240,232,0.3)', letterSpacing: '0.12em' }}>
          © 2026 Odysseia
        </p>
      </div>
    </footer>
  );
};

export default Footer;