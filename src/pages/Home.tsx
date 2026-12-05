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
  BrandReveal,
  TextMaskReveal,
  TiltCard,
  MagneticWrap,
  AnimatedCounter,
  BRAND_EASE,
} from '../components/MotionPrimitives';
import { WarmMarquee } from '../components/WarmMarquee';
import { WarmProcessShowcase } from '../components/WarmProcessShowcase';
import { BrandMarkShowcase } from '../components/BrandMarkShowcase';

export const Home: React.FC = () => {
  const pillars = [
    {
      num: '1. Web Design & Development',
      tag: 'ENGINEERING',
      icon: Layers,
      accent: '#5366B5',
      softBg: '#ECEFF9',
      desc: 'Fast, responsive, SEO-ready websites engineered to turn visitors into paying customers. Built with React & Next.js for conversion velocity.',
      points: [
        'Custom UI/UX aligned with brand clarity',
        'Sub-second speed with Google Core Web Vitals 95+',
        'Seamless CRM, WhatsApp & payment integrations',
      ],
      cta: 'Explore Web Solutions',
    },
    {
      num: '2. Content Creation & Shoots',
      tag: 'PRODUCTION',
      icon: Video,
      accent: '#171B3D',
      softBg: '#ECEFF9',
      desc: 'End-to-end scripting, on-location video shoots, and high-retention editing. Full 4K cinema gear brought straight to your store or office.',
      points: [
        'Hook-driven viral reel & short-form scripting',
        '4K multi-camera setup, wireless audio & lighting',
        'Motion captions, sound design & crisp colour grade',
      ],
      cta: 'Explore Shoot Production',
    },
    {
      num: '3. Instagram & Social Management',
      tag: 'ORGANIC REACH',
      icon: Instagram,
      accent: '#3F509E',
      softBg: '#ECEFF9',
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
      accent: '#5366B5',
      softBg: '#ECEFF9',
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
    <div className="min-h-screen bg-[#F2F3F7] text-[#171B3D] overflow-x-clip">
      {/* =========================================================================
          HERO SECTION (Digital-First Soft Grey + Midnight Navy & Electric Blue)
          ========================================================================= */}
      <section className="relative pt-12 pb-16 sm:pt-16 sm:pb-24 md:pt-28 md:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        {/* Architectural dot backdrop + drifting ambient Electric Blue orbs */}
        <div
          aria-hidden="true"
          className="brand-dot-grid absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="brand-orb brand-orb-slow absolute -top-12 left-1/2 -translate-x-1/2 w-[680px] h-[360px] bg-gradient-to-r from-[#5366B5]/20 via-[#7485CE]/15 to-[#171B3D]/10 blur-[110px] rounded-full pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="brand-orb brand-orb-delayed absolute top-24 right-4 w-72 h-72 bg-[#5366B5]/15 blur-[95px] rounded-full pointer-events-none"
        />

        <div className="relative z-10 flex flex-col items-center text-center">
          {/* Status Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: BRAND_EASE }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#DFE3F0] text-xs text-[#4E546C] shadow-brand-sm mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-[#5366B5]" />
            <span className="font-mono text-[11px] font-bold tracking-wide text-[#5366B5]">
              YUGAM //
            </span>
            <span className="text-[#171B3D] font-semibold">PLAN | CREATE | GROW</span>
          </motion.div>

          {/* Kinetic Masked Main Headline */}
          <h1 className="font-heading font-extrabold text-[2rem] sm:text-5xl lg:text-7xl tracking-tight max-w-5xl text-[#171B3D] leading-[1.1]">
            <TextMaskReveal delay={0.08}>Your Business. Our Focus.</TextMaskReveal>{' '}
            <span className="relative inline-block">
              <TextMaskReveal delay={0.22}>
                <span className="bg-gradient-to-r from-[#5366B5] via-[#3F509E] to-[#171B3D] bg-clip-text text-transparent pr-1">
                  Your Next Level.
                </span>
              </TextMaskReveal>
              {/* Self-drawing SVG Electric Blue upward chevron underline via GPU clip-path */}
              <motion.svg
                viewBox="0 0 360 16"
                fill="none"
                className="absolute -bottom-2 left-0 w-full h-3 pointer-events-none"
                aria-hidden="true"
                initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0 }}
                animate={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.52, ease: BRAND_EASE }}
              >
                <path
                  d="M4 11 C 95 4, 245 4, 356 10"
                  stroke="url(#brandUnderlineGrad)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="brandUnderlineGrad" x1="0" y1="0" x2="360" y2="0" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#5366B5" />
                    <stop offset="0.6" stopColor="#7485CE" />
                    <stop offset="1" stopColor="#171B3D" />
                  </linearGradient>
                </defs>
              </motion.svg>
            </span>
          </h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.35, ease: BRAND_EASE }}
            className="mt-7 text-base sm:text-xl text-[#4E546C] max-w-3xl font-normal leading-relaxed"
          >
            From high-converting React websites and viral cinema reels to precision Google & Meta campaigns—Yugam puts your business at the center and helps it move forward.
          </motion.p>

          {/* Magnetic CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.45, ease: BRAND_EASE }}
            className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <MagneticWrap className="w-full sm:w-auto">
              <Link
                to="/services"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#5366B5] to-[#171B3D] hover:from-[#3F509E] hover:to-[#0F122B] text-white font-heading font-semibold text-sm tracking-wide shadow-electric-glow transition-all flex items-center justify-center gap-2 group"
              >
                <span>Explore Growth Packages</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </MagneticWrap>

            <MagneticWrap className="w-full sm:w-auto">
              <Link
                to="/ventures"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white hover:bg-[#ECEFF9] border border-[#DFE3F0] hover:border-[#5366B5] text-[#171B3D] font-heading font-medium text-sm transition-all flex items-center justify-center gap-2 shadow-brand-sm group"
              >
                <Sparkles className="w-4 h-4 text-[#5366B5] group-hover:rotate-12 transition-transform" />
                <span>Explore Upcoming Ventures</span>
                <ArrowUpRight className="w-4 h-4 text-[#4E546C] group-hover:text-[#5366B5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </MagneticWrap>
          </motion.div>

          {/* Animated Live Metrics Strip */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.55, ease: BRAND_EASE }}
            className="mt-12 sm:mt-16 w-full max-w-4xl rounded-3xl bg-white p-4 sm:p-8 border border-[#DFE3F0] shadow-brand-md"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 text-left md:divide-x divide-[#ECEFF9]">
              <div className="p-3 sm:p-0 rounded-2xl bg-[#F2F3F7]/70 md:bg-transparent">
                <div className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#4E546C] mb-1">
                  Portfolio Brands
                </div>
                <div className="text-xl sm:text-3xl font-heading font-extrabold text-[#171B3D] flex items-baseline gap-1.5">
                  <AnimatedCounter to={50} suffix="+" />
                  <span className="text-[#5366B5] text-xs sm:text-sm font-semibold">Scaled</span>
                </div>
                <div className="text-[11px] text-[#4E546C] mt-1">Retail, D2C, Tech & B2B</div>
              </div>

              <div className="p-3 sm:p-0 md:pl-6 rounded-2xl bg-[#F2F3F7]/70 md:bg-transparent">
                <div className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#4E546C] mb-1">
                  Lead Growth
                </div>
                <div className="text-xl sm:text-3xl font-heading font-extrabold text-[#5366B5] flex items-baseline gap-1.5">
                  <AnimatedCounter to={3.4} decimals={1} suffix="x" />
                  <span className="text-[#171B3D] text-xs sm:text-sm font-semibold">Avg.</span>
                </div>
                <div className="text-[11px] text-[#4E546C] mt-1">Within first 60 days</div>
              </div>

              <div className="p-3 sm:p-0 md:pl-6 rounded-2xl bg-[#F2F3F7]/70 md:bg-transparent">
                <div className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#4E546C] mb-1">
                  Production Rig
                </div>
                <div className="text-xl sm:text-3xl font-heading font-extrabold text-[#171B3D] flex items-baseline gap-1.5">
                  <AnimatedCounter to={100} suffix="%" />
                  <span className="text-emerald-600 text-xs sm:text-sm font-semibold">In-House</span>
                </div>
                <div className="text-[11px] text-[#4E546C] mt-1">Zero freelance lag</div>
              </div>

              <div className="p-3 sm:p-0 md:pl-6 rounded-2xl bg-[#F2F3F7]/70 md:bg-transparent">
                <div className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#4E546C] mb-1">
                  Client Rating
                </div>
                <div className="text-xl sm:text-3xl font-heading font-extrabold text-[#171B3D] flex items-center gap-1.5">
                  <AnimatedCounter to={4.9} decimals={1} />
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-[#5366B5] text-[#5366B5]" />
                </div>
                <div className="text-[11px] text-[#4E546C] mt-1">38+ verified reviews</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Kinetic Marquee with Pause Button */}
      <WarmMarquee />

      {/* Interactive Brand Identity Showcase mirroring PDF Slides 1, 2, 5, 7 */}
      <BrandMarkShowcase />

      {/* =========================================================================
          CORE SERVICES 3D TILT + SPOTLIGHT BENTO GRID
          ========================================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <BrandReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECEFF9] border border-[#D4DBF2] text-[#5366B5] text-xs font-mono font-semibold mb-3">
                <Zap className="w-3.5 h-3.5 text-[#5366B5]" />
                <span>THE 4-PILLAR REVENUE SYSTEM</span>
              </div>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#171B3D] tracking-tight">
                Integrated Capabilities.{' '}
                <span className="text-[#5366B5]">Zero Silos.</span>
              </h2>
            </div>
            <p className="mt-4 md:mt-0 text-[#4E546C] text-sm sm:text-base max-w-md">
              We unite web engineering, cinema shoots, social strategy, and paid acquisition inside one unified Midnight Navy & Electric Blue growth machine.
            </p>
          </div>
        </BrandReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <BrandReveal key={pillar.num} delay={idx * 0.08} className="scroll-depth-card">
                <TiltCard className="group h-full rounded-3xl bg-white border border-[#DFE3F0] hover:border-[#5366B5] p-8 shadow-brand-sm hover:shadow-brand-md transition-colors">
                  <div>
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"
                      style={{ backgroundColor: pillar.softBg, color: pillar.accent }}
                    >
                      <Icon className="w-6 h-6" />
                    </div>

                    <div className="flex items-center justify-between mb-2 gap-2">
                      <h3 className="font-heading font-bold text-xl text-[#171B3D] group-hover:text-[#5366B5] transition-colors">
                        {pillar.num}
                      </h3>
                      <span className="text-[11px] font-mono text-[#4E546C] font-semibold">
                        {pillar.tag}
                      </span>
                    </div>

                    <p className="text-sm text-[#4E546C] leading-relaxed mb-6">{pillar.desc}</p>

                    <ul className="space-y-2.5 text-xs text-[#171B3D] font-medium mb-8">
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
                    className="inline-flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-wider group/link"
                    style={{ color: pillar.accent }}
                  >
                    <span>{pillar.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </TiltCard>
              </BrandReveal>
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
        <BrandReveal>
          <div className="relative rounded-3xl bg-white border border-[#DFE3F0] p-8 sm:p-12 lg:p-16 overflow-hidden shadow-brand-md">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECEFF9] border border-[#D4DBF2] text-[#5366B5] text-xs font-mono font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-[#5366B5]" />
                  <span>YUGAM INNOVATION LAB // VENTURE STUDIO</span>
                </div>

                <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#171B3D] tracking-tight leading-tight">
                  We Don't Just Scale Other Brands.{' '}
                  <span className="text-[#5366B5]">We Build Our Own.</span>
                </h2>

                <p className="text-[#4E546C] text-sm sm:text-base leading-relaxed">
                  Yugam operates as both a digital-first growth agency and a product incubator. Explore the proprietary platforms in active development:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <motion.div
                    whileHover={{ y: -3 }}
                    className="p-4 rounded-2xl bg-[#ECEFF9]/70 border border-[#D4DBF2]"
                  >
                    <div className="flex items-center gap-2 text-[#171B3D] font-heading font-bold text-sm mb-1">
                      <ShieldCheck className="w-4 h-4 text-[#5366B5]" />
                      <span>Gatbandhan AI</span>
                    </div>
                    <p className="text-xs text-[#4E546C]">
                      100% secure, multi-layer verified matchmaking eliminating fake profiles.
                    </p>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -3 }}
                    className="p-4 rounded-2xl bg-[#ECEFF9]/70 border border-[#D4DBF2]"
                  >
                    <div className="flex items-center gap-2 text-[#171B3D] font-heading font-bold text-sm mb-1">
                      <GraduationCap className="w-4 h-4 text-[#171B3D]" />
                      <span>Middle Bencher</span>
                    </div>
                    <p className="text-xs text-[#4E546C]">
                      Project-first skill training bridging degrees with real tech & growth careers.
                    </p>
                  </motion.div>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center">
                <div className="text-center lg:text-right space-y-4">
                  <div className="text-xs font-mono text-[#4E546C] uppercase tracking-widest font-semibold">
                    Early Access & Waitlist
                  </div>
                  <div className="text-3xl font-heading font-bold text-[#171B3D]">
                    Launching Q2 2026
                  </div>
                  <MagneticWrap>
                    <Link
                      to="/ventures"
                      className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#5366B5] to-[#171B3D] hover:opacity-95 text-white font-heading font-bold text-xs uppercase tracking-wider shadow-electric-glow transition-all"
                    >
                      <span>Explore Innovation Lab</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </MagneticWrap>
                </div>
              </div>
            </div>
          </div>
        </BrandReveal>
      </section>

      {/* =========================================================================
          SOCIAL PROOF & OUTCOMES
          ========================================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <BrandReveal>
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECEFF9] border border-[#D4DBF2] text-[#5366B5] text-xs font-mono font-semibold mb-3">
              <Award className="w-3.5 h-3.5 text-[#5366B5]" />
              <span>MEASURABLE OUTCOMES</span>
            </div>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#171B3D] tracking-tight">
              Real Revenue. Zero Fluff.
            </h2>
            <p className="mt-3 text-[#4E546C] text-sm sm:text-base">
              See how ambitious brands pair clear visual identity with disciplined conversion engineering.
            </p>
          </div>
        </BrandReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <BrandReveal delay={0.05} className="scroll-depth-card">
            <TiltCard className="h-full p-8 rounded-3xl bg-white border border-[#DFE3F0] shadow-brand-sm">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#ECEFF9] text-[#5366B5] border border-[#D4DBF2] font-semibold">
                    RETAIL & LIFESTYLE
                  </span>
                  <span className="text-emerald-600 font-heading font-bold text-sm">+340% Inquiries</span>
                </div>
                <h3 className="font-heading font-bold text-lg text-[#171B3D] mb-2">
                  Urban Luxe Furnishings (Delhi NCR)
                </h3>
                <p className="text-xs text-[#4E546C] leading-relaxed mb-4">
                  Replaced a sluggish WordPress site with a React storefront + 2 studio shoots generating 16 localized reels, backed by hyper-local Meta Ads.
                </p>
              </div>
              <div className="pt-4 border-t border-[#ECEFF9] flex items-center justify-between text-xs text-[#4E546C]">
                <span>Timeframe: 60 Days</span>
                <span className="text-[#171B3D] font-semibold">3.4x qualified walk-in leads</span>
              </div>
            </TiltCard>
          </BrandReveal>

          <BrandReveal delay={0.12} className="scroll-depth-card">
            <TiltCard className="h-full p-8 rounded-3xl bg-white border border-[#DFE3F0] shadow-brand-sm">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#171B3D] text-white font-semibold">
                    B2B PROFESSIONAL SERVICES
                  </span>
                  <span className="text-[#5366B5] font-heading font-bold text-sm">-42% Cost Per Lead</span>
                </div>
                <h3 className="font-heading font-bold text-lg text-[#171B3D] mb-2">
                  Apex Corporate Legal Advisors
                </h3>
                <p className="text-xs text-[#4E546C] leading-relaxed mb-4">
                  Restructured legacy Google Search campaigns, eliminated 60% irrelevant clicks, and launched a trust-focused partner landing page.
                </p>
              </div>
              <div className="pt-4 border-t border-[#ECEFF9] flex items-center justify-between text-xs text-[#4E546C]">
                <span>Timeframe: 45 Days</span>
                <span className="text-[#171B3D] font-semibold">Retained inquiries doubled</span>
              </div>
            </TiltCard>
          </BrandReveal>
        </div>

        <div className="text-center">
          <Link
            to="/reviews"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-[#ECEFF9] border border-[#DFE3F0] text-[#171B3D] font-heading font-semibold text-xs tracking-wider uppercase transition-colors shadow-xs"
          >
            <span>Read All Client Reviews & Case Studies</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* =========================================================================
          FINAL MIDNIGHT NAVY CTA BANNER (Matching Slide 1 & Slide 7)
          ========================================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <BrandReveal>
          <div className="relative rounded-3xl bg-[#171B3D] text-white p-10 sm:p-14 text-center overflow-hidden shadow-brand-md border border-[#232859]">
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#5366B5]/35 blur-[90px] pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#7485CE]/25 blur-[90px] pointer-events-none"
            />

            <div className="relative z-10 max-w-3xl mx-auto space-y-6">
              <div className="text-xs font-mono uppercase tracking-[0.25em] text-[#9BA9EA] font-semibold">
                PLAN  |  CREATE  |  GROW
              </div>
              <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
                Ready to Reach Your{' '}
                <span className="text-[#9BA9EA]">Next Level?</span>
              </h2>
              <p className="text-[#C9D0E6] text-sm sm:text-base leading-relaxed">
                Book a 30-minute discovery call with Yugam's growth partners. We'll audit your digital footprint and build an integrated roadmap tailored to your margins.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <MagneticWrap className="w-full sm:w-auto">
                  <Link
                    to="/contact"
                    className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#5366B5] hover:bg-[#6678C9] text-white font-heading font-bold text-xs uppercase tracking-wider shadow-electric-glow transition-all flex items-center justify-center gap-2"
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
        </BrandReveal>
      </section>
    </div>
  );
};
