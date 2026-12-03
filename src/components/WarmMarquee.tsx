import React, { useState } from 'react';
import { Pause, Play, Sparkles } from 'lucide-react';

const ITEMS = [
  'SUB-SECOND REACT STOREFRONTS',
  '4K ON-LOCATION CINEMA SHOOTS',
  'HIGH-RETENTION VIRAL REELS',
  'PRECISION META & GOOGLE ADS',
  'GATBANDHAN AI VENTURE LAB',
  'MIDDLE BENCHER SKILL STUDIO',
  '3.4X AVG. LEAD GROWTH',
];

export const WarmMarquee: React.FC = () => {
  const [paused, setPaused] = useState(false);

  return (
    <div className="relative border-y border-[#E7DFD3] bg-[#F3ECE1]/70 py-3.5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-4">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FFFDF9] border border-[#E7DFD3] hover:border-[#D95D39] text-[10px] font-mono font-semibold text-[#57534E] hover:text-[#1C1917] transition-colors z-10 shadow-xs"
          aria-label={paused ? 'Play marquee' : 'Pause marquee'}
        >
          {paused ? <Play className="w-3 h-3 text-[#D95D39]" /> : <Pause className="w-3 h-3 text-[#D95D39]" />}
          <span>{paused ? 'Play' : 'Pause'}</span>
        </button>

        <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className={`marquee-track ${paused ? '' : 'is-playing'}`}>
            {[...ITEMS, ...ITEMS].map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-4 px-5 text-xs font-mono font-semibold tracking-wider text-[#57534E] whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#D95D39]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
