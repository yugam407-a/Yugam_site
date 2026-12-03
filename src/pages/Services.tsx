import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Sparkles, HelpCircle, Zap, Camera, Globe, ChevronDown } from 'lucide-react';
import { WarmReveal, TiltCard, TextMaskReveal, WARM_EASE } from '../components/MotionPrimitives';

export const Services: React.FC = () => {
  const [billingType, setBillingType] = useState<'retainer' | 'standalone'>('retainer');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const retainers = [
    {
      id: 'starter-launchpad',
      name: 'Starter Launchpad',
      badge: 'Local & Emerging Brands',
      price: '₹35,000',
      period: '/ month',
      description:
        'Ideal for local businesses and emerging brands seeking a credible online presence and steady inbound leads.',
      popular: false,
      features: [
        'Up to 5-page responsive modern website',
        '1 half-day production shoot per month (Noida / NCR)',
        '8 high-retention Instagram reels + 8 static posts',
        'Meta Ads (Facebook & Instagram) setup + 2 campaigns',
        'Standard conversion tracking & lead alerts',
        'Monthly performance & ROI review report',
        'Direct WhatsApp support channel',
      ],
      ctaText: 'Select Starter Launchpad',
    },
    {
      id: 'growth-engine',
      name: 'Growth Engine',
      badge: 'Most Popular Choice',
      price: '₹75,000',
      period: '/ month',
      description:
        'Our flagship full-stack growth program for brands ready to dominate their category with synchronized execution.',
      popular: true,
      features: [
        'Custom 10-page dynamic website + full on-page SEO',
        '2 full-day production shoots/month with scripting',
        '15 high-impact reels + 12 carousels + daily stories',
        'Meta Ads + Google Search & Local Ads management',
        'Bi-weekly creative iteration & live ROAS dashboard',
        'Complete community management & DM funnels',
        'Bi-weekly strategic growth call with leadership',
        'Priority creative turnaround (48-hour sprints)',
      ],
      ctaText: 'Claim Growth Engine',
    },
    {
      id: 'market-dominator',
      name: 'Market Dominator',
      badge: 'Aggressive Scale & Enterprise',
      price: '₹1,40,000',
      period: '/ month',
      description:
        'Enterprise revenue infrastructure for ambitious brands demanding cinema production and multi-channel ad scale.',
      popular: false,
      features: [
        'Full custom web app / e-commerce + sub-second speed',
        '4 full-day cinema shoots/month with talent & scripts',
        '25+ reels + daily stories + full DM & comment handling',
        'Full-funnel Meta, Google Search, Display & YouTube Ads',
        'Dedicated senior Growth Manager & creative director',
        'Weekly financial ROI & unit economics audits',
        'Custom interactive tools & A/B landing tests',
        'Direct executive WhatsApp/Slack channel',
      ],
      ctaText: 'Scale with Dominator',
    },
  ];

  const standaloneProjects = [
    {
      id: 'standalone-web',
      name: 'Custom Web & Funnel Build',
      tagline: 'High-Converting Digital Flagship',
      price: 'from ₹45,000',
      timeline: '2 – 3 Weeks',
      description:
        'Bespoke React or Next.js website engineered for speed, warm editorial UX, and high conversion rates.',
      deliverables: [
        'Up to 8 custom designed, responsive pages',
        'Speed score 95+ on Google PageSpeed',
        'CRM, WhatsApp & Email lead integrations',
        'Technical SEO setup + GA4 telemetry',
        '1 month post-launch technical warranty',
      ],
    },
    {
      id: 'standalone-shoot',
      name: 'Cinema Production Shoot Pack',
      tagline: 'High-Retention Video Assets',
      price: 'from ₹30,000',
      timeline: '1 Week Turnaround',
      description:
        'On-location shoot with cinema cameras, wireless audio, and warm lighting—scripted, directed, and edited.',
      deliverables: [
        '1 full-day on-location shoot in Delhi NCR',
        'Director, DP, cinema lighting & sound rig',
        '10 fully edited viral reels with dynamic captions',
        'Raw b-roll footage cloud repository',
        'Hook scripting tailored for Instagram & YouTube',
      ],
    },
    {
      id: 'standalone-social',
      name: '30-Day Social Growth Sprint',
      tagline: 'Organic Reach & Profile Overhaul',
      price: 'from ₹25,000',
      timeline: '30 Days Active',
      description:
        'Focused 30-day sprint to refresh your grid, optimize your bio & highlights, and deploy proven reel formats.',
      deliverables: [
        'Full account audit & warm visual grid refresh',
        '30-day content calendar & hook scripting',
        '12 custom graphics/carousels + publishing',
        'Reels SEO & discovery keyword strategy',
        'End-of-month reach & engagement audit',
      ],
    },
    {
      id: 'standalone-ads',
      name: 'Paid Ads Funnel Setup & Launch',
      tagline: 'Predictable Customer Acquisition',
      price: 'from ₹35,000',
      timeline: '4 Weeks Launch + Calibrate',
      description:
        'Complete architecture of Meta & Google Ads: pixel events, creative hooks, and high-intent landing conversion.',
      deliverables: [
        'Meta Pixel & Google Tag Manager verification',
        'Top, Middle & Bottom of Funnel architecture',
        '3 high-converting creative angles',
        '1 dedicated high-intent landing page',
        '14-day post-launch bidding calibration',
      ],
    },
  ];

  const faqs = [
    {
      question: 'Why hire Yugam instead of separate freelancers for web, video, and ads?',
      answer:
        'Separate freelancers operate in silos: web developers rarely understand ad hooks, and videographers do not track landing page ROAS. Yugam unifies strategy, code, cinema production, and media buying under one roof.',
    },
    {
      question: 'Where do the video shoots take place?',
      answer:
        'Our in-house production crew is based in Noida and shoots across Delhi NCR (Noida, Delhi, Gurugram, Ghaziabad, Faridabad) directly at your store, office, or studio.',
    },
    {
      question: 'Is ad spend included in the monthly retainer fee?',
      answer:
        'No. Ad spend is paid directly to Google or Meta from your own ad account for 100% billing transparency and asset ownership.',
    },
    {
      question: 'Are there long-term lock-in contracts?',
      answer:
        'No long-term lock-ins. Retainers start with a 3-month runway for algorithmic calibration and content compounding, then continue month-to-month with a 30-day notice.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#1C1917] overflow-x-hidden">
      <section className="relative pt-16 pb-20 md:pt-24 md:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <div
          aria-hidden="true"
          className="warm-orb warm-orb-slow absolute top-6 left-1/2 -translate-x-1/2 w-[560px] h-[280px] bg-gradient-to-r from-[#D95D39]/14 via-[#F59E0B]/16 to-transparent blur-[110px] rounded-full pointer-events-none"
        />

        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FCEEE9] border border-[#F5CBBF] text-[#B84322] text-xs font-mono font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[#D95D39]" />
            <span>CAPABILITIES & TRANSPARENT PRICING</span>
          </div>

          <h1 className="font-heading font-extrabold text-4xl sm:text-6xl text-[#1C1917] tracking-tight leading-tight">
            <TextMaskReveal>Predictable Growth Systems.</TextMaskReveal>{' '}
            <TextMaskReveal delay={0.14}>
              <span className="font-serif-editorial italic font-semibold bg-gradient-to-r from-[#D95D39] to-[#D97706] bg-clip-text text-transparent pr-1">
                Zero Hidden Surprises.
              </span>
            </TextMaskReveal>
          </h1>

          <p className="text-[#57534E] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Choose an integrated monthly growth retainer for compounding brand equity, or pick a standalone sprint tailored to your immediate milestone.
          </p>

          {/* Animated Sliding Pill Toggle */}
          <div className="pt-6 flex items-center justify-center">
            <div className="p-1.5 rounded-2xl bg-[#F3ECE1] border border-[#E7DFD3] inline-flex items-center gap-1 shadow-inner">
              {(['retainer', 'standalone'] as const).map((mode) => {
                const active = billingType === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setBillingType(mode)}
                    className={`relative px-6 py-2.5 rounded-xl text-xs font-heading font-bold transition-colors z-10 ${
                      active ? 'text-[#1C1917]' : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="billing-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-xl bg-[#FFFDF9] shadow-warm-sm border border-[#E7DFD3] -z-10"
                      />
                    )}
                    {mode === 'retainer'
                      ? 'Monthly Growth Retainers'
                      : 'Standalone / One-Time Projects'}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          {billingType === 'retainer' ? (
            <motion.div
              key="retainers"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.32, ease: WARM_EASE }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch"
            >
              {retainers.map((tier) => (
                <TiltCard
                  key={tier.id}
                  className={`relative rounded-3xl p-8 flex flex-col justify-between bg-[#FFFDF9] ${
                    tier.popular
                      ? 'border-2 border-[#D95D39] shadow-warm-md lg:-translate-y-2'
                      : 'border border-[#E7DFD3] shadow-warm-sm'
                  }`}
                >
                  {tier.popular && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#D95D39] to-[#F59E0B] text-white text-[11px] font-heading font-extrabold uppercase tracking-wider shadow-md whitespace-nowrap">
                      {tier.badge}
                    </div>
                  )}

                  <div>
                    {!tier.popular && (
                      <span className="text-[11px] font-mono text-[#78716C] uppercase tracking-widest font-semibold block mb-2">
                        {tier.badge}
                      </span>
                    )}

                    <h3 className="font-heading font-extrabold text-2xl text-[#1C1917] mt-1">
                      {tier.name}
                    </h3>

                    <p className="text-xs text-[#57534E] mt-2 min-h-[36px] leading-relaxed">
                      {tier.description}
                    </p>

                    <div className="mt-6 pb-6 border-b border-[#EFE7DA] flex items-baseline gap-1.5">
                      <span className="font-heading font-extrabold text-4xl text-[#1C1917]">
                        {tier.price}
                      </span>
                      <span className="text-xs text-[#78716C] font-mono">{tier.period}</span>
                    </div>

                    <div className="mt-6 space-y-3">
                      <div className="text-[11px] font-mono text-[#D95D39] uppercase tracking-wider font-bold">
                        What's Included:
                      </div>
                      <ul className="space-y-2.5">
                        {tier.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5 text-xs text-[#1C1917]">
                            <Check className="w-4 h-4 text-[#4D7C0F] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#EFE7DA]">
                    <Link
                      to={`/contact?package=${tier.id}`}
                      className={`w-full py-3.5 px-4 rounded-xl font-heading font-semibold text-xs tracking-wider uppercase text-center block transition-all ${
                        tier.popular
                          ? 'bg-gradient-to-r from-[#D95D39] to-[#B84322] hover:from-[#C2410C] hover:to-[#9A3412] text-white shadow-warm-glow'
                          : 'bg-[#F3ECE1] hover:bg-[#E7DFD3] text-[#1C1917]'
                      }`}
                    >
                      {tier.ctaText}
                    </Link>
                  </div>
                </TiltCard>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="standalone"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.32, ease: WARM_EASE }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {standaloneProjects.map((proj) => (
                <TiltCard
                  key={proj.id}
                  className="rounded-3xl bg-[#FFFDF9] border border-[#E7DFD3] hover:border-[#D97706] p-8 flex flex-col justify-between shadow-warm-sm group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono text-[#D97706] font-semibold tracking-wider">
                        {proj.tagline}
                      </span>
                      <span className="px-2.5 py-1 rounded bg-[#F3ECE1] border border-[#E7DFD3] text-[11px] font-mono text-[#57534E] font-medium">
                        {proj.timeline}
                      </span>
                    </div>

                    <h3 className="font-heading font-bold text-2xl text-[#1C1917] group-hover:text-[#D95D39] transition-colors">
                      {proj.name}
                    </h3>

                    <div className="text-xl font-heading font-bold text-[#1C1917] mt-3 pb-4 border-b border-[#EFE7DA]">
                      {proj.price}
                    </div>

                    <p className="text-xs text-[#57534E] mt-4 leading-relaxed">{proj.description}</p>

                    <div className="mt-6 space-y-2.5">
                      <div className="text-[11px] font-mono text-[#78716C] uppercase tracking-wider font-bold">
                        Key Deliverables:
                      </div>
                      <ul className="space-y-2">
                        {proj.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs text-[#1C1917]">
                            <Check className="w-3.5 h-3.5 text-[#D95D39] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#EFE7DA]">
                    <Link
                      to={`/contact?package=${proj.id}`}
                      className="w-full py-3.5 px-4 rounded-xl bg-[#F3ECE1] hover:bg-[#D95D39] hover:text-white text-[#1C1917] font-heading font-semibold text-xs tracking-wider uppercase text-center block transition-colors"
                    >
                      Inquire About This Project
                    </Link>
                  </div>
                </TiltCard>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Deep Dive Discipline Cards */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#E7DFD3]">
        <WarmReveal>
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FCEEE9] border border-[#F5CBBF] text-[#B84322] text-xs font-mono font-semibold mb-3">
              <Zap className="w-3.5 h-3.5 text-[#D95D39]" />
              <span>EXCELLENCE IN EVERY DISCIPLINE</span>
            </div>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#1C1917] tracking-tight">
              How Each Pillar Fuels Growth
            </h2>
          </div>
        </WarmReveal>

        <div className="space-y-10">
          <WarmReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#FFFDF9] p-8 sm:p-12 rounded-3xl border border-[#E7DFD3] shadow-warm-sm">
              <div className="lg:col-span-7 space-y-4">
                <div className="w-10 h-10 rounded-xl bg-[#FCEEE9] text-[#D95D39] flex items-center justify-center">
                  <Globe className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-bold text-2xl text-[#1C1917]">
                  Websites Built for Conversion, Not Just Looks
                </h3>
                <p className="text-[#57534E] text-sm leading-relaxed">
                  Pretty websites that load slowly leak revenue. We engineer conversion-first web architecture with crisp typography, fast rendering, and effortless inquiry capture.
                </p>
              </div>
              <div className="lg:col-span-5 bg-[#FAF6F0] p-6 rounded-2xl border border-[#E7DFD3] space-y-4">
                <div className="text-xs font-mono text-[#D95D39] font-bold">BENCHMARK PERFORMANCE</div>
                <div>
                  <div className="flex justify-between text-xs text-[#1C1917] mb-1">
                    <span>Core Web Vitals</span>
                    <span className="text-[#4D7C0F] font-bold">98/100</span>
                  </div>
                  <div className="w-full bg-[#E7DFD3] h-2 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 0.98 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, ease: WARM_EASE }}
                      style={{ transformOrigin: 'left' }}
                      className="bg-[#4D7C0F] h-full w-full"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs text-[#1C1917] mb-1">
                    <span>Mobile Responsiveness</span>
                    <span className="text-[#D95D39] font-bold">100%</span>
                  </div>
                  <div className="w-full bg-[#E7DFD3] h-2 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: 0.12, ease: WARM_EASE }}
                      style={{ transformOrigin: 'left' }}
                      className="bg-[#D95D39] h-full w-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </WarmReveal>

          <WarmReveal delay={0.08}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#FFFDF9] p-8 sm:p-12 rounded-3xl border border-[#E7DFD3] shadow-warm-sm">
              <div className="lg:col-span-7 space-y-4">
                <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] text-[#D97706] flex items-center justify-center">
                  <Camera className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-bold text-2xl text-[#1C1917]">
                  Cinema Production at Your Doorstep
                </h3>
                <p className="text-[#57534E] text-sm leading-relaxed">
                  Stock templates do not build trust. We bring 4K cinema rigs, warm lighting, and wireless audio straight to your Delhi NCR space to capture real authority.
                </p>
              </div>
              <div className="lg:col-span-5 bg-[#FAF6F0] p-6 rounded-2xl border border-[#E7DFD3] space-y-4">
                <div className="text-xs font-mono text-[#D97706] font-bold">CONTENT RETENTION</div>
                <div>
                  <div className="flex justify-between text-xs text-[#1C1917] mb-1">
                    <span>0–3s Hook Hold Rate</span>
                    <span className="text-[#D97706] font-bold">78%</span>
                  </div>
                  <div className="w-full bg-[#E7DFD3] h-2 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 0.78 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, ease: WARM_EASE }}
                      style={{ transformOrigin: 'left' }}
                      className="bg-[#D97706] h-full w-full"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs text-[#1C1917] mb-1">
                    <span>Full Watch Completion</span>
                    <span className="text-[#B84322] font-bold">54%</span>
                  </div>
                  <div className="w-full bg-[#E7DFD3] h-2 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 0.54 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: 0.12, ease: WARM_EASE }}
                      style={{ transformOrigin: 'left' }}
                      className="bg-[#B84322] h-full w-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </WarmReveal>
        </div>
      </section>

      {/* Animated FAQ Accordion */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <WarmReveal>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F3ECE1] border border-[#E7DFD3] text-[#57534E] text-xs font-mono font-semibold mb-3">
              <HelpCircle className="w-3.5 h-3.5 text-[#D95D39]" />
              <span>FREQUENTLY ASKED QUESTIONS</span>
            </div>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#1C1917] tracking-tight">
              Clear Answers Before We Start
            </h2>
          </div>
        </WarmReveal>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.question}
                className="rounded-2xl bg-[#FFFDF9] border border-[#E7DFD3] shadow-xs overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full p-6 text-left flex items-center justify-between gap-4"
                >
                  <span className="font-heading font-bold text-sm sm:text-base text-[#1C1917]">
                    {faq.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.22 }}
                    className="shrink-0"
                  >
                    <ChevronDown className="w-5 h-5 text-[#D95D39]" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: WARM_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-xs sm:text-sm text-[#57534E] leading-relaxed border-t border-[#EFE7DA] pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
