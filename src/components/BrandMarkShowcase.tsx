import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { YugamLogo } from './YugamLogo';
import { BRAND_EASE, BrandReveal } from './MotionPrimitives';

type FocusLetter = 'none' | 'U' | 'A';

export const BrandMarkShowcase: React.FC = () => {
  const [focus, setFocus] = useState<FocusLetter>('none');

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <BrandReveal>
        <div className="rounded-3xl sm:rounded-[2rem] bg-[#171B3D] text-white p-5 sm:p-12 lg:p-16 relative overflow-hidden shadow-brand-md border border-[#232859]">
          {/* Decorative Left Electric Blue Spine inspired by Slide 1 */}
          <div
            aria-hidden="true"
            className="absolute left-0 top-0 bottom-0 w-1.5 sm:w-2 bg-gradient-to-b from-[#5366B5] via-[#7485CE] to-[#5366B5]"
          />

          {/* Ambient Electric Blue bloom */}
          <div
            aria-hidden="true"
            className="brand-orb brand-orb-slow absolute -top-20 right-10 w-80 h-80 rounded-full bg-[#5366B5]/25 blur-[100px] pointer-events-none"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pl-2 sm:pl-0">
            {/* Left Copy & Interactive U / A Story Selectors */}
            <div className="lg:col-span-6 space-y-5 sm:space-y-6 order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#5366B5]/25 border border-[#7485CE]/40 text-[#C9D0E6] text-[11px] sm:text-xs font-mono font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-[#7485CE]" />
                <span>THE STORY BEHIND THE MARK</span>
              </div>

              <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-white tracking-tight leading-tight">
                A Mark Built for Business Growth.
              </h2>

              <p className="text-sm sm:text-base text-[#C9D0E6] leading-relaxed">
                Hover or tap <strong className="text-white">U</strong> or{' '}
                <strong className="text-white">A</strong> to inspect how your business and upward momentum sit at the core of our mark.
              </p>

              {/* Interactive U & A Cards matching Slide 2 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <motion.button
                  type="button"
                  onMouseEnter={() => setFocus('U')}
                  onMouseLeave={() => setFocus('none')}
                  onClick={() => setFocus(focus === 'U' ? 'none' : 'U')}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  className={`text-left p-4 rounded-2xl border transition-all ${
                    focus === 'U'
                      ? 'bg-[#5366B5] border-white/40 text-white shadow-electric-glow'
                      : 'bg-white/[0.06] border-white/15 text-[#C9D0E6] hover:bg-white/[0.1]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <span className="font-heading font-extrabold text-2xl text-[#9BA9EA] leading-none">
                      {focus === 'U' ? <span className="text-white">U</span> : 'U'}
                    </span>
                    <span className="text-xs font-mono font-bold text-white uppercase tracking-wide">
                      = YOU / YOUR BUSINESS
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed opacity-90">
                    The highlighted U keeps your brand, vision, and ambitions at the centre of everything we do.
                  </p>
                </motion.button>

                <motion.button
                  type="button"
                  onMouseEnter={() => setFocus('A')}
                  onMouseLeave={() => setFocus('none')}
                  onClick={() => setFocus(focus === 'A' ? 'none' : 'A')}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  className={`text-left p-4 rounded-2xl border transition-all ${
                    focus === 'A'
                      ? 'bg-[#5366B5] border-white/40 text-white shadow-electric-glow'
                      : 'bg-white/[0.06] border-white/15 text-[#C9D0E6] hover:bg-white/[0.1]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <span className="font-heading font-extrabold text-2xl text-[#9BA9EA] leading-none">
                      {focus === 'A' ? <span className="text-white">A</span> : 'A'}
                    </span>
                    <span className="text-xs font-mono font-bold text-white uppercase tracking-wide">
                      = ADVANCE / GROWTH
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed opacity-90">
                    The rising, pointed chevron A symbolises progress and moving forward to your next level.
                  </p>
                </motion.button>
              </div>
            </div>

            {/* Right Crisp White Rounded Logo Plaque mirroring Slide 1 & 7 */}
            <div className="lg:col-span-6 flex flex-col items-center order-1 lg:order-2">
              <motion.div
                whileHover={{ scale: 1.02, y: -3 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="w-full max-w-md rounded-2xl sm:rounded-[2rem] bg-white px-5 py-8 sm:px-8 sm:py-12 shadow-2xl flex flex-col items-center justify-center relative"
              >
                <YugamLogo size="hero" showTagline={true} variant="light" highlightPart={focus} />

                <AnimatePresence mode="wait">
                  {focus !== 'none' && (
                    <motion.div
                      key={focus}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2, ease: BRAND_EASE }}
                      className="mt-4 px-3 py-1 rounded-full bg-[#ECEFF9] border border-[#D4DBF2] text-[11px] font-mono font-semibold text-[#5366B5]"
                    >
                      {focus === 'U'
                        ? 'YOU — Client Vision at the Centre'
                        : 'ADVANCE — Rising Peak & Upward Momentum'}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Promise Ribbon */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs font-mono font-semibold tracking-wider text-[#C9D0E6]">
                <span className="text-white">PLAN</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#7485CE]" />
                <span className="text-white">CREATE</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#7485CE]" />
                <span className="text-white">GROW</span>
              </div>
            </div>
          </div>
        </div>
      </BrandReveal>
    </section>
  );
};
