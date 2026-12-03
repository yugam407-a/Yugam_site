import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Layers, Video, TrendingUp, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { WARM_EASE, WarmReveal } from './MotionPrimitives';

const PHASES = [
  {
    id: 'audit',
    num: '01',
    label: 'Plan & Audit',
    duration: 'Days 1 – 3',
    icon: Compass,
    color: '#D95D39',
    softBg: '#FCEEE9',
    title: 'Strategic Blueprint & Funnel Diagnostics',
    summary:
      'We dissect your unit economics, competitor positioning, and traffic leaks before writing a single line of code or rolling a camera.',
    bullets: [
      'Conversion bottleneck & margin audit',
      'Audience persona & hook angle mapping',
      '90-day integrated growth roadmap',
    ],
    metricLabel: 'Clarity Score',
    metricValue: '100% Aligned',
  },
  {
    id: 'build',
    num: '02',
    label: 'Create Web',
    duration: 'Days 4 – 14',
    icon: Layers,
    color: '#D97706',
    softBg: '#FEF3C7',
    title: 'Sub-Second Storefronts & Landing Funnels',
    summary:
      'Engineered with modern React & Next.js architecture to keep bounce rates low, Core Web Vitals above 95, and lead capture frictionless.',
    bullets: [
      'Custom responsive UI with warm brand identity',
      'Instant WhatsApp, CRM & payment handoffs',
      'Technical SEO & GA4 conversion telemetry',
    ],
    metricLabel: 'Speed Benchmark',
    metricValue: '98 / 100',
  },
  {
    id: 'shoot',
    num: '03',
    label: 'Cinema Shoot',
    duration: 'Days 7 – 20',
    icon: Video,
    color: '#B84322',
    softBg: '#FCEEE9',
    title: 'On-Location 4K Production & Viral Editing',
    summary:
      'Our Noida studio crew brings cinema cameras, lighting, and teleprompters straight to your space to capture authentic story-led reels.',
    bullets: [
      '3-second hook scripting for modern feeds',
      'Multi-cam 4K shoot + studio wireless audio',
      'Motion captions, SFX & warm colour grade',
    ],
    metricLabel: 'Hook Retention',
    metricValue: '78% Avg.',
  },
  {
    id: 'scale',
    num: '04',
    label: 'Paid Scale',
    duration: 'Ongoing Sprints',
    icon: TrendingUp,
    color: '#4D7C0F',
    softBg: '#ECFCCB',
    title: 'Precision Meta & Google Ad Calibration',
    summary:
      'We connect our custom video creatives directly to high-intent ad funnels, trimming wasted spend and compounding profitable ROAS.',
    bullets: [
      'Google Search + Meta multi-funnel testing',
      'Bi-weekly creative refreshes against fatigue',
      'Live unit-economics & CPL tracking',
    ],
    metricLabel: 'Avg. Lift',
    metricValue: '3.4x Leads',
  },
];

export const WarmProcessShowcase: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PHASES[activeIndex];
  const Icon = current.icon;

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <WarmReveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FCEEE9] border border-[#F5CBBF] text-[#B84322] text-xs font-mono font-semibold mb-3">
              <span>INTERACTIVE PLAYBOOK</span>
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#1C1917] tracking-tight">
              Plan. Create.{' '}
              <span className="font-serif-editorial italic font-semibold text-[#D95D39]">
                Grow Together.
              </span>
            </h2>
          </div>
          <p className="text-sm text-[#57534E] max-w-md">
            Scrub through the four synchronized phases of a Yugam engagement—zero handoff friction between strategy, code, camera, and media buying.
          </p>
        </div>
      </WarmReveal>

      {/* Interactive Phase Selector Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {PHASES.map((phase, idx) => {
          const isActive = idx === activeIndex;
          const PhaseIcon = phase.icon;
          return (
            <button
              key={phase.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`relative text-left p-4 rounded-2xl border transition-colors ${
                isActive
                  ? 'border-[#D95D39] text-[#1C1917]'
                  : 'border-[#E7DFD3] bg-[#FFFDF9]/70 text-[#57534E] hover:border-[#D6CBB9]'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="warm-phase-active"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-2xl bg-[#FFFDF9] shadow-warm-md -z-10"
                />
              )}
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-mono text-xs font-bold" style={{ color: phase.color }}>
                  {phase.num}
                </span>
                <PhaseIcon className="w-4 h-4" style={{ color: isActive ? phase.color : '#A8A29E' }} />
              </div>
              <div className="font-heading font-bold text-sm">{phase.label}</div>
              <div className="text-[11px] font-mono text-[#78716C] mt-0.5">{phase.duration}</div>
            </button>
          );
        })}
      </div>

      {/* Animated Detail Stage */}
      <div className="rounded-3xl bg-[#FFFDF9] border border-[#E7DFD3] shadow-warm-md p-8 sm:p-12 overflow-hidden relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.35, ease: WARM_EASE }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2.5">
                <div
                  className="w-11 h-11 rounded-2xl flex items-center justify-center"
                  style={{ backgroundColor: current.softBg, color: current.color }}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <span className="font-mono text-xs font-semibold text-[#78716C] uppercase tracking-wider">
                  Phase {current.num} • {current.duration}
                </span>
              </div>

              <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#1C1917]">
                {current.title}
              </h3>

              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                {current.summary}
              </p>

              <ul className="space-y-2.5 pt-1">
                {current.bullets.map((b, bIdx) => (
                  <motion.li
                    key={b}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 * bIdx, duration: 0.35, ease: WARM_EASE }}
                    className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#1C1917]"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: current.color }} />
                    <span>{b}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Right Visual Kinetic Meter */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#FAF6F0] border border-[#E7DFD3] p-6 sm:p-8 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#78716C]">
                    {current.metricLabel}
                  </span>
                  <span
                    className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold"
                    style={{ backgroundColor: current.softBg, color: current.color }}
                  >
                    PHASE {current.num}
                  </span>
                </div>

                <div className="font-heading font-extrabold text-4xl text-[#1C1917]">
                  {current.metricValue}
                </div>

                {/* Animated Progress Bar */}
                <div className="w-full h-2.5 rounded-full bg-[#E7DFD3] overflow-hidden">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: (activeIndex + 1) / PHASES.length }}
                    transition={{ duration: 0.65, ease: WARM_EASE }}
                    style={{ backgroundColor: current.color, transformOrigin: 'left' }}
                    className="h-full w-full rounded-full"
                  />
                </div>

                <div className="pt-2 flex items-center justify-between text-xs text-[#57534E]">
                  <span>Pipeline Progress</span>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1 font-heading font-bold hover:underline"
                    style={{ color: current.color }}
                  >
                    <span>Start Phase 01</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
