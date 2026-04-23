'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface BookingPanelProps {
  onClose: () => void;
  onSwitchToConcierge: () => void;
}

const TRIP_STYLES = [
  { id: 'island-hopping', label: 'Island Hopping', desc: 'Milos · Folegandros · Sifnos · Hydra' },
  { id: 'single-villa', label: 'Private Villa Stay', desc: 'One island, one home, complete immersion' },
  { id: 'honeymoon', label: 'Honeymoon', desc: 'Santorini · Paros · Naxos — curated for two' },
];

const TIERS = [
  {
    id: 'meltemi',
    name: 'Meltemi',
    greek: 'μελτέμι',
    desc: 'The north wind that clears the sky. Thoughtful curation, private transfers, hand-selected properties.',
    range: 'From €6,500 per couple',
  },
  {
    id: 'elios',
    name: 'Elios',
    greek: 'ήλιος',
    desc: 'Named for the sun. Exclusive villas, private boat charters, chef dinners under the stars.',
    range: 'From €14,000 per couple',
  },
  {
    id: 'mythos',
    name: 'Mythos',
    greek: 'μύθος',
    desc: 'The legend tier. Closed-door access, island buyouts, experiences that don\'t appear anywhere.',
    range: 'Quoted privately',
  },
];

const BookingPanel: React.FC<BookingPanelProps> = ({ onClose, onSwitchToConcierge }) => {
  const [tripStyle, setTripStyle] = useState('');
  const [tier, setTier] = useState('');
  const [partySize, setPartySize] = useState('2');
  const [travelMonth, setTravelMonth] = useState('');
  const [step, setStep] = useState(1);

  return (
    <div
      className="fixed inset-0 z-[200] flex items-end md:items-center justify-center modal-overlay"
      style={{ background: 'rgba(7, 42, 31, 0.85)', backdropFilter: 'blur(8px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="modal-panel w-full md:max-w-2xl md:mx-4 rounded-t-2xl md:rounded-2xl overflow-hidden"
        style={{ background: 'var(--aegean)', border: '1px solid rgba(138,122,91,0.3)', maxHeight: '92vh', overflowY: 'auto' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 sticky top-0" style={{ background: 'var(--aegean)', borderBottom: '1px solid rgba(138,122,91,0.2)' }}>
          <div>
            <p className="text-xs tracking-widest uppercase mb-1" style={{ color: 'var(--brass)', letterSpacing: '0.25em' }}>Begin Your Journey</p>
            <h3 className="font-fraunces text-2xl font-light" style={{ color: 'var(--linen)' }}>Reserve This Journey</h3>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
            style={{ background: 'rgba(138,122,91,0.15)', color: 'var(--linen)' }}
          >
            <Icon name="XMarkIcon" size={18} />
          </button>
        </div>

        <div className="px-8 py-8 space-y-10">
          {/* Step 1: Trip Style */}
          <div>
            <p className="text-xs tracking-widest uppercase mb-5" style={{ color: 'var(--brass)', letterSpacing: '0.22em' }}>01 — How do you want to travel?</p>
            <div className="space-y-3">
              {TRIP_STYLES.map((style) => (
                <button
                  key={style.id}
                  onClick={() => setTripStyle(style.id)}
                  className={`tier-card w-full text-left px-5 py-4 rounded-sm ${tripStyle === style.id ? 'active' : ''}`}
                  style={{ background: tripStyle === style.id ? 'rgba(212,115,106,0.08)' : 'rgba(245,240,232,0.03)' }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium mb-1" style={{ color: 'var(--linen)' }}>{style.label}</p>
                      <p className="text-xs" style={{ color: 'rgba(245,240,232,0.5)' }}>{style.desc}</p>
                    </div>
                    {tripStyle === style.id && (
                      <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'var(--coral)' }}>
                        <Icon name="CheckIcon" size={12} className="text-white" />
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <hr className="brass-rule" />

          {/* Step 2: Travel Month + Party Size */}
          <div>
            <p className="text-xs tracking-widest uppercase mb-5" style={{ color: 'var(--brass)', letterSpacing: '0.22em' }}>02 — When & who?</p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs mb-2" style={{ color: 'rgba(245,240,232,0.5)', letterSpacing: '0.12em' }}>Travel Month</label>
                <select
                  value={travelMonth}
                  onChange={(e) => setTravelMonth(e.target.value)}
                  className="w-full px-4 py-3 rounded-sm text-sm appearance-none"
                  style={{ background: 'rgba(245,240,232,0.06)', border: '1px solid rgba(138,122,91,0.3)', color: 'var(--linen)', outline: 'none' }}
                >
                  <option value="">Select month</option>
                  {['May', 'June', 'July', 'August', 'September', 'October'].map((m) => (
                    <option key={m} value={m} style={{ background: 'var(--aegean)' }}>{m} 2026</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs mb-2" style={{ color: 'rgba(245,240,232,0.5)', letterSpacing: '0.12em' }}>Party Size</label>
                <select
                  value={partySize}
                  onChange={(e) => setPartySize(e.target.value)}
                  className="w-full px-4 py-3 rounded-sm text-sm appearance-none"
                  style={{ background: 'rgba(245,240,232,0.06)', border: '1px solid rgba(138,122,91,0.3)', color: 'var(--linen)', outline: 'none' }}
                >
                  {['2', '3–4', '5–6', '7–10', '11+'].map((n) => (
                    <option key={n} value={n} style={{ background: 'var(--aegean)' }}>{n} travellers</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <hr className="brass-rule" />

          {/* Step 3: Tier */}
          <div>
            <p className="text-xs tracking-widest uppercase mb-5" style={{ color: 'var(--brass)', letterSpacing: '0.22em' }}>03 — Choose your register</p>
            <div className="space-y-3">
              {TIERS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTier(t.id)}
                  className={`tier-card w-full text-left px-5 py-5 rounded-sm ${tier === t.id ? 'active' : ''}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-baseline gap-3 mb-1.5">
                        <p className="text-base font-fraunces font-light" style={{ color: 'var(--linen)' }}>{t.name}</p>
                        <p className="text-xs font-fraunces italic" style={{ color: 'var(--brass)' }}>{t.greek}</p>
                      </div>
                      <p className="text-xs leading-relaxed mb-2" style={{ color: 'rgba(245,240,232,0.5)' }}>{t.desc}</p>
                      <p className="text-xs font-medium" style={{ color: tier === t.id ? 'var(--coral)' : 'rgba(245,240,232,0.4)', letterSpacing: '0.08em' }}>{t.range}</p>
                    </div>
                    {tier === t.id && (
                      <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-1" style={{ background: 'var(--coral)' }}>
                        <Icon name="CheckIcon" size={12} className="text-white" />
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="space-y-3 pt-2">
            <button
              className="w-full py-4 rounded-sm text-sm font-medium tracking-widest uppercase transition-all duration-300 hover:opacity-90"
              style={{ background: 'var(--coral)', color: 'var(--linen)', letterSpacing: '0.2em' }}
            >
              Send My Request
            </button>
            <button
              onClick={onSwitchToConcierge}
              className="w-full py-4 rounded-sm text-sm font-medium tracking-widest uppercase transition-all duration-300"
              style={{ background: 'transparent', border: '1px solid rgba(138,122,91,0.35)', color: 'rgba(245,240,232,0.65)', letterSpacing: '0.2em' }}
            >
              Design Your Own Instead
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPanel;