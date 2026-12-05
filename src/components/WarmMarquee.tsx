import React, { useState } from 'react';
import { Pause, Play, Sparkles } from 'lucide-react';

const ITEMS = [
  'PLAN  |  CREATE  |  GROW',
  'U = YOU / YOUR BUSINESS',
  'A = ADVANCE / UPWARD GROWTH',
  'SUB-SECOND REACT STOREFRONTS',
  '4K ON-LOCATION CINEMA SHOOTS',
  'PRECISION META & GOOGLE ADS',
  'GATBANDHAN AI VENTURE LAB',
  'MIDDLE BENCHER SKILL STUDIO',
];

export const WarmMarquee: React.FC = () => {
  const [paused, setPaused] = useState(false);

  return (
    <div className="relative border-y border-[#DFE3F0] bg-white py-3.5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-4">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F2F3F7] border border-[#DFE3F0] hover:border-[#5366B5] text-[10px] font-mono font-semibold text-[#4E546C] hover:text-[#171B3D] transition-colors z-10 shadow-xs"
          aria-label={paused ? 'Play marquee' : 'Pause marquee'}
        >
          {paused ? (
            <Play className="w-3 h-3 text-[#5366B5]" />
          ) : (
            <Pause className="w-3 h-3 text-[#5366B5]" />
          )}
          <span>{paused ? 'Play' : 'Pause'}</span>
        </button>

        <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className={`marquee-track ${paused ? '' : 'is-playing'}`}>
            {[...ITEMS, ...ITEMS].map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-4 px-5 text-xs font-mono font-semibold tracking-wider text-[#171B3D] whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#5366B5]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
