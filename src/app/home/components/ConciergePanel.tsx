'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface ConciergePanelProps {
  onClose: () => void;
  onSwitchToBooking: () => void;
}

const ISLANDS = [
  'Santorini', 'Mykonos', 'Rhodes', 'Corfu', 'Crete',
  'Paros', 'Naxos', 'Milos', 'Hydra', 'Sifnos',
  'Folegandros', 'Ithaca', 'Kefalonia', 'Skiathos', 'None yet'
];

const ConciergePanel: React.FC<ConciergePanelProps> = ({ onClose, onSwitchToBooking }) => {
  const [selected, setSelected] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');

  const toggleIsland = (island: string) => {
    setSelected((prev) =>
      prev.includes(island) ? prev.filter((i) => i !== island) : [...prev, island]
    );
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-end md:items-center justify-center modal-overlay"
      style={{ background: 'rgba(7, 42, 31, 0.85)', backdropFilter: 'blur(8px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="chat-panel w-full md:max-w-xl md:mx-4 rounded-t-2xl md:rounded-2xl overflow-hidden"
        style={{ background: 'var(--aegean)', border: '1px solid rgba(138,122,91,0.3)', maxHeight: '92vh', overflowY: 'auto' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 sticky top-0" style={{ background: 'var(--aegean)', borderBottom: '1px solid rgba(138,122,91,0.2)' }}>
          <div>
            <p className="text-xs tracking-widest uppercase mb-1" style={{ color: 'var(--brass)', letterSpacing: '0.25em' }}>Private Concierge</p>
            <h3 className="font-fraunces text-2xl font-light" style={{ color: 'var(--linen)' }}>Design Your Own</h3>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
            style={{ background: 'rgba(138,122,91,0.15)', color: 'var(--linen)' }}
          >
            <Icon name="XMarkIcon" size={18} />
          </button>
        </div>

        {!submitted ? (
          <div className="px-8 py-8 space-y-8">
            <p className="text-base font-fraunces italic font-light leading-relaxed" style={{ color: 'rgba(245,240,232,0.75)' }}>
              Before we begin, tell us which islands you've already visited. We'll make sure we're not sending you somewhere familiar.
            </p>

            <div>
              <p className="text-xs tracking-widest uppercase mb-4" style={{ color: 'var(--brass)', letterSpacing: '0.22em' }}>Islands I've already been to</p>
              <div className="flex flex-wrap gap-2">
                {ISLANDS.map((island) => (
                  <button
                    key={island}
                    onClick={() => toggleIsland(island)}
                    className="px-4 py-2 rounded-sm text-xs font-medium transition-all duration-200"
                    style={{
                      background: selected.includes(island) ? 'rgba(212,115,106,0.15)' : 'rgba(245,240,232,0.05)',
                      border: `1px solid ${selected.includes(island) ? 'var(--coral)' : 'rgba(138,122,91,0.25)'}`,
                      color: selected.includes(island) ? 'var(--coral)' : 'rgba(245,240,232,0.65)',
                      letterSpacing: '0.06em',
                    }}
                  >
                    {island}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs tracking-widest uppercase mb-3" style={{ color: 'var(--brass)', letterSpacing: '0.22em' }}>Your email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full px-4 py-3 rounded-sm text-sm"
                style={{
                  background: 'rgba(245,240,232,0.05)',
                  border: '1px solid rgba(138,122,91,0.3)',
                  color: 'var(--linen)',
                  outline: 'none',
                }}
              />
            </div>

            <div>
              <label className="block text-xs tracking-widest uppercase mb-3" style={{ color: 'var(--brass)', letterSpacing: '0.22em' }}>What are you looking for? (optional)</label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={3}
                placeholder="A quiet villa. A boat we can call ours for a week. Something my assistant can't find on Google."
                className="w-full px-4 py-3 rounded-sm text-sm resize-none"
                style={{
                  background: 'rgba(245,240,232,0.05)',
                  border: '1px solid rgba(138,122,91,0.3)',
                  color: 'var(--linen)',
                  outline: 'none',
                }}
              />
            </div>

            <div className="space-y-3">
              <button
                onClick={() => setSubmitted(true)}
                className="w-full py-4 rounded-sm text-sm font-medium tracking-widest uppercase transition-all duration-300 hover:opacity-90"
                style={{ background: 'var(--coral)', color: 'var(--linen)', letterSpacing: '0.2em' }}
              >
                Begin the Conversation
              </button>
              <button
                onClick={onSwitchToBooking}
                className="w-full py-3 text-xs tracking-widest uppercase transition-colors"
                style={{ color: 'rgba(245,240,232,0.4)', letterSpacing: '0.18em' }}
              >
                Back to curated journeys →
              </button>
            </div>
          </div>
        ) : (
          <div className="px-8 py-16 text-center space-y-6">
            <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto" style={{ background: 'rgba(212,115,106,0.15)', border: '1px solid rgba(212,115,106,0.3)' }}>
              <Icon name="EnvelopeIcon" size={24} style={{ color: 'var(--coral)' }} />
            </div>
            <h4 className="font-fraunces text-2xl font-light italic" style={{ color: 'var(--linen)' }}>
              Your message is on its way.
            </h4>
            <p className="text-sm leading-relaxed" style={{ color: 'rgba(245,240,232,0.6)' }}>
              A member of our team will reach you within 24 hours. We read every note before we reply — no auto-responses, no templates.
            </p>
            <button
              onClick={onClose}
              className="text-xs tracking-widest uppercase transition-colors"
              style={{ color: 'var(--brass)', letterSpacing: '0.2em' }}
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ConciergePanel;