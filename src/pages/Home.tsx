import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Layers,
  Video,
  Instagram,
  Target,
  ShieldCheck,
  GraduationCap,
  CheckCircle2,
  Star,
  Zap,
  ChevronRight,
  Award,
} from 'lucide-react';
import {
  WarmReveal,
  TextMaskReveal,
  TiltCard,
  MagneticWrap,
  AnimatedCounter,
  WARM_EASE,
} from '../components/MotionPrimitives';
import { WarmMarquee } from '../components/WarmMarquee';
import { WarmProcessShowcase } from '../components/WarmProcessShowcase';

export const Home: React.FC = () => {
  const pillars = [
    {
      num: '1. Web Design & Development',
      tag: 'ENGINEERING',
      icon: Layers,
      accent: '#D95D39',
      softBg: '#FCEEE9',
      desc: 'Fast, responsive, SEO-ready websites engineered to turn visitors into paying customers. Built with React & Next.js for conversion velocity.',
      points: [
        'Custom UI/UX with responsive editorial layouts',
        'Sub-second speed with Google Core Web Vitals 95+',
        'Seamless CRM, WhatsApp & payment integrations',
      ],
      cta: 'Explore Web Solutions',
    },
    {
      num: '2. Content Creation & Shoots',
      tag: 'PRODUCTION',
      icon: Video,
      accent: '#D97706',
      softBg: '#FEF3C7',
      desc: 'End-to-end scripting, on-location video shoots, and high-retention editing. Full 4K cinema gear brought straight to your store or office.',
      points: [
        'Hook-driven viral reel & short-form scripting',
        '4K multi-camera setup, wireless audio & lighting',
        'Motion captions, sound design & warm colour grade',
      ],
      cta: 'Explore Shoot Production',
    },
    {
      num: '3. Instagram & Social Management',
      tag: 'ORGANIC REACH',
      icon: Instagram,
      accent: '#B84322',
      softBg: '#FCEEE9',
      desc: 'Complete account handling—content calendars, reel publishing, community engagement, and organic brand authority that turns attention into trust.',
      points: [
        'Monthly 15–30 custom reels, carousels & stories',
        'Daily community replies & DM lead funnels',
        'Consistent brand voice & cohesive grid look',
      ],
      cta: 'Explore Social Handling',
    },
    {
      num: '4. Performance Marketing',
      tag: 'PAID SCALE',
      icon: Target,
      accent: '#4D7C0F',
      softBg: '#ECFCCB',
      desc: 'Data-backed Google & Meta campaigns built to lift ROAS and lower cost per lead. Ad copy, reel creatives, and landing pages stay tightly aligned.',
      points: [
        'High-intent Google Search, Shopping & YouTube Ads',
        'Hyper-targeted Meta audience & retargeting funnels',
        'Bi-weekly creative testing & live ROAS tracking',
      ],
      cta: 'Explore Paid Advertising',
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#1C1917] overflow-x-hidden">
      {/* =========================================================================
          HERO SECTION
          ========================================================================= */}
      <section className="relative pt-16 pb-24 md:pt-28 md:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        {/* Sunlit Warm Ambient Orbs (compositor-only transforms) */}
        <div
          aria-hidden="true"
          className="warm-orb warm-orb-slow absolute -top-12 left-1/2 -translate-x-1/2 w-[680px] h-[360px] bg-gradient-to-r from-[#D95D39]/18 via-[#F59E0B]/20 to-[#E07A5F]/12 blur-[110px] rounded-full pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="warm-orb warm-orb-delayed absolute top-24 right-4 w-72 h-72 bg-[#F59E0B]/15 blur-[90px] rounded-full pointer-events-none"
        />

        <div className="relative z-10 flex flex-col items-center text-center">
          {/* Status Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: WARM_EASE }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFFDF9] border border-[#E7DFD3] text-xs text-[#57534E] shadow-warm-sm mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-[#4D7C0F]" />
            <span className="font-mono text-[11px] font-bold tracking-wide text-[#D95D39]">
              YUGAM STUDIO //
            </span>
            <span className="text-[#1C1917] font-medium">Plan • Create • Grow</span>
          </motion.div>

          {/* Kinetic Masked Main Headline */}
          <h1 className="font-heading font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight max-w-5xl text-[#1C1917] leading-[1.08]">
            <TextMaskReveal delay={0.08}>We Build, Shoot, and</TextMaskReveal>{' '}
            <span className="relative inline-block">
              <TextMaskReveal delay={0.22}>
                <span className="font-serif-editorial italic font-semibold bg-gradient-to-r from-[#D95D39] via-[#B84322] to-[#D97706] bg-clip-text text-transparent pr-1">
                  Scale Your Business.
                </span>
              </TextMaskReveal>
              {/* Self-drawing SVG warm brushstroke underline via GPU clip-path reveal */}
              <motion.svg
                viewBox="0 0 360 16"
                fill="none"
                className="absolute -bottom-2 left-0 w-full h-3 pointer-events-none"
                aria-hidden="true"
                initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0 }}
                animate={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.52, ease: WARM_EASE }}
              >
                <path
                  d="M4 11 C 90 3, 250 3, 356 10"
                  stroke="url(#warmUnderlineGrad)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="warmUnderlineGrad" x1="0" y1="0" x2="360" y2="0" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#D95D39" />
                    <stop offset="0.55" stopColor="#F59E0B" />
                    <stop offset="1" stopColor="#B84322" />
                  </linearGradient>
                </defs>
              </motion.svg>
            </span>
          </h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.35, ease: WARM_EASE }}
            className="mt-7 text-base sm:text-xl text-[#57534E] max-w-3xl font-normal leading-relaxed"
          >
            From warm, high-converting websites and viral cinema reels to precision Google & Meta ad campaigns—Yugam turns ambitious brands into market leaders while building proprietary tech for tomorrow.
          </motion.p>

          {/* Magnetic CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.45, ease: WARM_EASE }}
            className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <MagneticWrap className="w-full sm:w-auto">
              <Link
                to="/services"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#D95D39] to-[#B84322] hover:from-[#C2410C] hover:to-[#9A3412] text-white font-heading font-semibold text-sm tracking-wide shadow-warm-glow transition-all flex items-center justify-center gap-2 group"
              >
                <span>Explore Growth Packages</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </MagneticWrap>

            <MagneticWrap className="w-full sm:w-auto">
              <Link
                to="/ventures"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#FFFDF9] hover:bg-[#F3ECE1] border border-[#E7DFD3] hover:border-[#D97706] text-[#1C1917] font-heading font-medium text-sm transition-all flex items-center justify-center gap-2 shadow-warm-sm group"
              >
                <Sparkles className="w-4 h-4 text-[#D97706] group-hover:rotate-12 transition-transform" />
                <span>Explore Upcoming Ventures</span>
                <ArrowUpRight className="w-4 h-4 text-[#78716C] group-hover:text-[#D95D39] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </MagneticWrap>
          </motion.div>

          {/* Animated Live Metrics Strip */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.55, ease: WARM_EASE }}
            className="mt-16 w-full max-w-4xl rounded-3xl bg-[#FFFDF9] p-6 sm:p-8 border border-[#E7DFD3] shadow-warm-md"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-left divide-y md:divide-y-0 md:divide-x divide-[#EFE7DA]">
              <div className="pt-3 md:pt-0">
                <div className="text-xs font-mono uppercase tracking-wider text-[#78716C] mb-1">
                  Portfolio Brands
                </div>
                <div className="text-2xl sm:text-3xl font-heading font-extrabold text-[#1C1917] flex items-baseline gap-1.5">
                  <AnimatedCounter to={50} suffix="+" />
                  <span className="text-[#D95D39] text-sm font-semibold">Scaled</span>
                </div>
                <div className="text-[11px] text-[#78716C] mt-1">Retail, D2C, Tech & B2B</div>
              </div>

              <div className="pt-3 md:pt-0 md:pl-6">
                <div className="text-xs font-mono uppercase tracking-wider text-[#78716C] mb-1">
                  Lead Growth
                </div>
                <div className="text-2xl sm:text-3xl font-heading font-extrabold text-[#D97706] flex items-baseline gap-1.5">
                  <AnimatedCounter to={3.4} decimals={1} suffix="x" />
                  <span className="text-[#57534E] text-sm font-semibold">Avg.</span>
                </div>
                <div className="text-[11px] text-[#78716C] mt-1">Within first 60 days</div>
              </div>

              <div className="pt-3 md:pt-0 md:pl-6">
                <div className="text-xs font-mono uppercase tracking-wider text-[#78716C] mb-1">
                  Production Rig
                </div>
                <div className="text-2xl sm:text-3xl font-heading font-extrabold text-[#1C1917] flex items-baseline gap-1.5">
                  <AnimatedCounter to={100} suffix="%" />
                  <span className="text-[#4D7C0F] text-sm font-semibold">In-House</span>
                </div>
                <div className="text-[11px] text-[#78716C] mt-1">Zero freelance lag</div>
              </div>

              <div className="pt-3 md:pt-0 md:pl-6">
                <div className="text-xs font-mono uppercase tracking-wider text-[#78716C] mb-1">
                  Client Rating
                </div>
                <div className="text-2xl sm:text-3xl font-heading font-extrabold text-[#1C1917] flex items-center gap-1.5">
                  <AnimatedCounter to={4.9} decimals={1} />
                  <Star className="w-5 h-5 fill-[#F59E0B] text-[#F59E0B]" />
                </div>
                <div className="text-[11px] text-[#78716C] mt-1">38+ verified reviews</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Kinetic Marquee with Pause Button */}
      <WarmMarquee />

      {/* =========================================================================
          CORE SERVICES 3D TILT BENTO GRID
          ========================================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <WarmReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FCEEE9] border border-[#F5CBBF] text-[#B84322] text-xs font-mono font-semibold mb-3">
                <Zap className="w-3.5 h-3.5 text-[#D95D39]" />
                <span>THE 4-PILLAR REVENUE SYSTEM</span>
              </div>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#1C1917] tracking-tight">
                Integrated Capabilities.{' '}
                <span className="font-serif-editorial italic font-semibold text-[#D95D39]">
                  Zero Silos.
                </span>
              </h2>
            </div>
            <p className="mt-4 md:mt-0 text-[#57534E] text-sm sm:text-base max-w-md">
              We unite bespoke web engineering, cinema shoots, social craft, and paid acquisition under one sunlit roof.
            </p>
          </div>
        </WarmReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <WarmReveal key={pillar.num} delay={idx * 0.08}>
                <TiltCard className="h-full rounded-3xl bg-[#FFFDF9] border border-[#E7DFD3] hover:border-[#D95D39]/50 p-8 shadow-warm-sm hover:shadow-warm-md transition-colors flex flex-col justify-between">
                  <div>
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6"
                      style={{ backgroundColor: pillar.softBg, color: pillar.accent }}
                    >
                      <Icon className="w-6 h-6" />
                    </div>

                    <div className="flex items-center justify-between mb-2 gap-2">
                      <h3 className="font-heading font-bold text-xl text-[#1C1917]">
                        {pillar.num}
                      </h3>
                      <span className="text-[11px] font-mono text-[#78716C] font-semibold">
                        {pillar.tag}
                      </span>
                    </div>

                    <p className="text-sm text-[#57534E] leading-relaxed mb-6">{pillar.desc}</p>

                    <ul className="space-y-2.5 text-xs text-[#1C1917] font-medium mb-8">
                      {pillar.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2">
                          <CheckCircle2
                            className="w-4 h-4 shrink-0"
                            style={{ color: pillar.accent }}
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-wider group"
                    style={{ color: pillar.accent }}
                  >
                    <span>{pillar.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </TiltCard>
              </WarmReveal>
            );
          })}
        </div>
      </section>

      {/* Interactive 4-Phase Process Playbook */}
      <WarmProcessShowcase />

      {/* =========================================================================
          YUGAM INNOVATION LAB BANNER
          ========================================================================= */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <WarmReveal>
          <div className="relative rounded-3xl bg-gradient-to-br from-[#FEF3C7]/60 via-[#FFFDF9] to-[#FCEEE9]/70 border border-[#E7DFD3] p-8 sm:p-12 lg:p-16 overflow-hidden shadow-warm-md">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FEF3C7] border border-[#FCD34D] text-[#92400E] text-xs font-mono font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
                  <span>YUGAM INNOVATION LAB // VENTURE STUDIO</span>
                </div>

                <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#1C1917] tracking-tight leading-tight">
                  We Don't Just Scale Other Brands.{' '}
                  <span className="font-serif-editorial italic font-semibold bg-gradient-to-r from-[#D95D39] to-[#D97706] bg-clip-text text-transparent">
                    We Build Our Own.
                  </span>
                </h2>

                <p className="text-[#57534E] text-sm sm:text-base leading-relaxed">
                  Yugam operates as both a creative growth studio and a product incubator. Explore the proprietary platforms in active development:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <motion.div
                    whileHover={{ y: -3 }}
                    className="p-4 rounded-2xl bg-[#FFFDF9] border border-[#E7DFD3] shadow-xs"
                  >
                    <div className="flex items-center gap-2 text-[#1C1917] font-heading font-bold text-sm mb-1">
                      <ShieldCheck className="w-4 h-4 text-[#D97706]" />
                      <span>Gatbandhan AI</span>
                    </div>
                    <p className="text-xs text-[#57534E]">
                      100% secure, multi-layer verified matchmaking eliminating fake profiles.
                    </p>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -3 }}
                    className="p-4 rounded-2xl bg-[#FFFDF9] border border-[#E7DFD3] shadow-xs"
                  >
                    <div className="flex items-center gap-2 text-[#1C1917] font-heading font-bold text-sm mb-1">
                      <GraduationCap className="w-4 h-4 text-[#D95D39]" />
                      <span>Middle Bencher</span>
                    </div>
                    <p className="text-xs text-[#57534E]">
                      Project-first skill training bridging degrees with real tech & growth careers.
                    </p>
                  </motion.div>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center">
                <div className="text-center lg:text-right space-y-4">
                  <div className="text-xs font-mono text-[#78716C] uppercase tracking-widest font-semibold">
                    Early Access & Waitlist
                  </div>
                  <div className="text-3xl font-heading font-bold text-[#1C1917]">
                    Launching Q2 2026
                  </div>
                  <MagneticWrap>
                    <Link
                      to="/ventures"
                      className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#D97706] to-[#B45309] hover:from-[#B45309] hover:to-[#92400E] text-white font-heading font-bold text-xs uppercase tracking-wider shadow-md transition-all"
                    >
                      <span>Explore Innovation Lab</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </MagneticWrap>
                </div>
              </div>
            </div>
          </div>
        </WarmReveal>
      </section>

      {/* =========================================================================
          SOCIAL PROOF & OUTCOMES
          ========================================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <WarmReveal>
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECFCCB] border border-[#BEF264] text-[#3F6212] text-xs font-mono font-semibold mb-3">
              <Award className="w-3.5 h-3.5 text-[#4D7C0F]" />
              <span>MEASURABLE OUTCOMES</span>
            </div>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#1C1917] tracking-tight">
              Real Revenue. Zero Fluff.
            </h2>
            <p className="mt-3 text-[#57534E] text-sm sm:text-base">
              See how ambitious brands pair warm creative craft with disciplined conversion engineering.
            </p>
          </div>
        </WarmReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <WarmReveal delay={0.05}>
            <TiltCard className="h-full p-8 rounded-3xl bg-[#FFFDF9] border border-[#E7DFD3] shadow-warm-sm">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#FCEEE9] text-[#B84322] border border-[#F5CBBF] font-semibold">
                  RETAIL & LIFESTYLE
                </span>
                <span className="text-[#4D7C0F] font-heading font-bold text-sm">+340% Inquiries</span>
              </div>
              <h3 className="font-heading font-bold text-lg text-[#1C1917] mb-2">
                Urban Luxe Furnishings (Delhi NCR)
              </h3>
              <p className="text-xs text-[#57534E] leading-relaxed mb-4">
                Replaced a sluggish WordPress site with a React storefront + 2 studio shoots generating 16 localized reels, backed by hyper-local Meta Ads.
              </p>
              <div className="pt-4 border-t border-[#EFE7DA] flex items-center justify-between text-xs text-[#78716C]">
                <span>Timeframe: 60 Days</span>
                <span className="text-[#1C1917] font-semibold">3.4x qualified walk-in leads</span>
              </div>
            </TiltCard>
          </WarmReveal>

          <WarmReveal delay={0.12}>
            <TiltCard className="h-full p-8 rounded-3xl bg-[#FFFDF9] border border-[#E7DFD3] shadow-warm-sm">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#FEF3C7] text-[#92400E] border border-[#FCD34D] font-semibold">
                  B2B PROFESSIONAL SERVICES
                </span>
                <span className="text-[#D95D39] font-heading font-bold text-sm">-42% Cost Per Lead</span>
              </div>
              <h3 className="font-heading font-bold text-lg text-[#1C1917] mb-2">
                Apex Corporate Legal Advisors
              </h3>
              <p className="text-xs text-[#57534E] leading-relaxed mb-4">
                Restructured legacy Google Search campaigns, eliminated 60% irrelevant clicks, and launched a trust-focused partner landing page.
              </p>
              <div className="pt-4 border-t border-[#EFE7DA] flex items-center justify-between text-xs text-[#78716C]">
                <span>Timeframe: 45 Days</span>
                <span className="text-[#1C1917] font-semibold">Retained inquiries doubled</span>
              </div>
            </TiltCard>
          </WarmReveal>
        </div>

        <div className="text-center">
          <Link
            to="/reviews"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FFFDF9] hover:bg-[#F3ECE1] border border-[#E7DFD3] text-[#1C1917] font-heading font-semibold text-xs tracking-wider uppercase transition-colors shadow-xs"
          >
            <span>Read All Client Reviews & Case Studies</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* =========================================================================
          FINAL WARM ESPRESSO CTA BANNER
          ========================================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <WarmReveal>
          <div className="relative rounded-3xl bg-gradient-to-br from-[#29201B] via-[#1C1917] to-[#3A2218] text-[#FAF6F0] p-10 sm:p-14 text-center overflow-hidden shadow-warm-md">
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#D95D39]/25 blur-[90px] pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#F59E0B]/20 blur-[90px] pointer-events-none"
            />

            <div className="relative z-10 max-w-3xl mx-auto space-y-6">
              <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
                Ready to Usher in Your{' '}
                <span className="font-serif-editorial italic font-semibold text-[#F59E0B]">
                  Next Era
                </span>{' '}
                of Growth?
              </h2>
              <p className="text-[#E7DFD3] text-sm sm:text-base leading-relaxed">
                Book a 30-minute discovery call with Yugam's growth partners. We'll audit your digital footprint and map out an integrated roadmap tailored to your margins.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <MagneticWrap className="w-full sm:w-auto">
                  <Link
                    to="/contact"
                    className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#D95D39] to-[#F59E0B] hover:opacity-95 text-white font-heading font-bold text-xs uppercase tracking-wider shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <span>Book a Growth Call</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </MagneticWrap>
                <Link
                  to="/services"
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-heading font-medium text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
                >
                  <span>View Retainer Tiers</span>
                </Link>
              </div>
            </div>
          </div>
        </WarmReveal>
      </section>
    </div>
  );
};
