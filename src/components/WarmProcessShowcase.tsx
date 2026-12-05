import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Layers, Video, TrendingUp, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND_EASE, BrandReveal } from './MotionPrimitives';

const PHASES = [
  {
    id: 'audit',
    num: '01',
    label: 'Plan & Audit',
    duration: 'Days 1 – 3',
    icon: Compass,
    color: '#171B3D',
    softBg: '#ECEFF9',
    title: 'Strategic Blueprint & Funnel Diagnostics',
    summary:
      'We put your business at the center — auditing traffic leaks, margins, and competitor blindspots before rolling a camera or writing code.',
    bullets: [
      'Conversion bottleneck & margin audit',
      'Audience persona & hook angle mapping',
      '90-day integrated PLAN → CREATE → GROW roadmap',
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
    color: '#5366B5',
    softBg: '#ECEFF9',
    title: 'Sub-Second Storefronts & Landing Funnels',
    summary:
      'Digital-first React & Next.js architecture engineered for clean trust, Core Web Vitals above 95, and frictionless inquiry capture.',
    bullets: [
      'Custom responsive UI aligned to brand identity',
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
    color: '#3F509E',
    softBg: '#ECEFF9',
    title: 'On-Location 4K Production & Viral Editing',
    summary:
      'Our Noida studio crew brings cinema cameras, lighting, and teleprompters straight to your space to capture authentic story-led reels.',
    bullets: [
      '3-second hook scripting for modern feeds',
      'Multi-cam 4K shoot + studio wireless audio',
      'Motion captions, SFX & crisp colour grade',
    ],
    metricLabel: 'Hook Retention',
    metricValue: '78% Avg.',
  },
  {
    id: 'scale',
    num: '04',
    label: 'Upward Grow',
    duration: 'Ongoing Sprints',
    icon: TrendingUp,
    color: '#5366B5',
    softBg: '#ECEFF9',
    title: 'Precision Meta & Google Ad Calibration',
    summary:
      'Embodying the rising geometric A peak: we pair custom creatives directly with high-intent funnels to trim wasted spend and scale ROAS.',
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
      <BrandReveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECEFF9] border border-[#D4DBF2] text-[#5366B5] text-xs font-mono font-semibold mb-3">
              <span>OUR PROMISE // INTERACTIVE PLAYBOOK</span>
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#171B3D] tracking-tight">
              Plan. Create.{' '}
              <span className="text-[#5366B5]">Move Forward.</span>
            </h2>
          </div>
          <p className="text-sm text-[#4E546C] max-w-md">
            Scrub through the four synchronized phases of a Yugam sprint—zero handoff friction between strategy, code, camera, and paid growth.
          </p>
        </div>
      </BrandReveal>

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
                  ? 'border-[#5366B5] text-[#171B3D]'
                  : 'border-[#DFE3F0] bg-white/80 text-[#4E546C] hover:border-[#5366B5]/50'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="brand-phase-active"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-2xl bg-white shadow-brand-md -z-10"
                />
              )}
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-mono text-xs font-bold" style={{ color: phase.color }}>
                  {phase.num}
                </span>
                <PhaseIcon className="w-4 h-4" style={{ color: isActive ? phase.color : '#8E95B0' }} />
              </div>
              <div className="font-heading font-bold text-sm">{phase.label}</div>
              <div className="text-[11px] font-mono text-[#6B728E] mt-0.5">{phase.duration}</div>
            </button>
          );
        })}
      </div>

      {/* Animated Detail Stage */}
      <div className="rounded-3xl bg-white border border-[#DFE3F0] shadow-brand-md p-5 sm:p-10 lg:p-12 overflow-hidden relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.35, ease: BRAND_EASE }}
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
                <span className="font-mono text-xs font-semibold text-[#6B728E] uppercase tracking-wider">
                  Phase {current.num} • {current.duration}
                </span>
              </div>

              <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#171B3D]">
                {current.title}
              </h3>

              <p className="text-sm sm:text-base text-[#4E546C] leading-relaxed">
                {current.summary}
              </p>

              <ul className="space-y-2.5 pt-1">
                {current.bullets.map((b, bIdx) => (
                  <motion.li
                    key={b}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 * bIdx, duration: 0.35, ease: BRAND_EASE }}
                    className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#171B3D]"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-[#5366B5]" />
                    <span>{b}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Right Midnight Navy Kinetic Meter */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#171B3D] text-white p-6 sm:p-8 space-y-5 shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#C9D0E6]">
                    {current.metricLabel}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-[#5366B5] text-white">
                    PHASE {current.num}
                  </span>
                </div>

                <div className="font-heading font-extrabold text-4xl text-white">
                  {current.metricValue}
                </div>

                <div className="w-full h-2.5 rounded-full bg-white/15 overflow-hidden">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: (activeIndex + 1) / PHASES.length }}
                    transition={{ duration: 0.65, ease: BRAND_EASE }}
                    style={{ transformOrigin: 'left' }}
                    className="h-full w-full rounded-full bg-gradient-to-r from-[#5366B5] to-[#8C9CEB]"
                  />
                </div>

                <div className="pt-2 flex items-center justify-between text-xs text-[#C9D0E6]">
                  <span>Growth Trajectory</span>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1 font-heading font-bold text-white hover:text-[#9BA9EA]"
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
