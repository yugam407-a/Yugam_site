import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ShieldCheck,
  Lock,
  Cpu,
  HeartHandshake,
  CheckCircle2,
  Send,
  Users,
  Code,
  Briefcase,
  Flame,
  ArrowRight,
  Mail,
} from 'lucide-react';
import { BrandReveal, TextMaskReveal, TiltCard, BRAND_EASE } from '../components/MotionPrimitives';

export const Ventures: React.FC = () => {
  const [gatbandhanEmail, setGatbandhanEmail] = useState('');
  const [gatbandhanRole, setGatbandhanRole] = useState('Individual / Early User');
  const [gatbandhanSubmitted, setGatbandhanSubmitted] = useState(false);

  const [middleEmail, setMiddleEmail] = useState('');
  const [middleTrack, setMiddleTrack] = useState('Full-Stack Tech & AI');
  const [middleSubmitted, setMiddleSubmitted] = useState(false);

  const handleGatbandhanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gatbandhanEmail) return;
    setGatbandhanSubmitted(true);
  };

  const handleMiddleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!middleEmail) return;
    setMiddleSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#F2F3F7] text-[#171B3D] overflow-x-clip">
      <section className="relative pt-12 pb-14 md:pt-24 md:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center overflow-hidden">
        <div
          aria-hidden="true"
          className="brand-orb brand-orb-slow absolute top-10 left-1/2 -translate-x-1/2 w-[620px] h-[300px] bg-gradient-to-r from-[#5366B5]/20 via-[#7485CE]/15 to-transparent blur-[120px] rounded-full pointer-events-none"
        />

        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECEFF9] border border-[#D4DBF2] text-[#5366B5] text-xs font-mono font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[#5366B5]" />
            <span>YUGAM INNOVATION LAB // VENTURE STUDIO</span>
          </div>

          <h1 className="font-heading font-extrabold text-4xl sm:text-6xl text-[#171B3D] tracking-tight leading-tight">
            <TextMaskReveal>Where Agency Craft Meets</TextMaskReveal>{' '}
            <TextMaskReveal delay={0.14}>
              <span className="bg-gradient-to-r from-[#5366B5] to-[#171B3D] bg-clip-text text-transparent pr-1">
                Product Innovation.
              </span>
            </TextMaskReveal>
          </h1>

          <p className="text-[#4E546C] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Beyond client growth, Yugam invests engineering and storytelling craft into proprietary platforms across trusted matchmaking and practical career education.
          </p>
        </div>
      </section>

      {/* Flagship 1: Gatbandhan AI */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <BrandReveal>
          <div className="rounded-3xl bg-white border border-[#DFE3F0] p-5 sm:p-10 lg:p-16 shadow-brand-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-[#171B3D] text-white text-xs font-mono font-bold">
                    FLAGSHIP VENTURE 01
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#ECEFF9] text-[#5366B5] border border-[#D4DBF2] text-xs font-mono font-semibold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#5366B5]" />
                    In Development • Launching Soon
                  </span>
                </div>

                <div>
                  <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-[#171B3D] tracking-tight">
                    Gatbandhan AI
                  </h2>
                  <div className="text-sm sm:text-base font-heading font-semibold text-[#5366B5] mt-2">
                    100% Secure, Intelligent, and Intentional Matchmaking.
                  </div>
                </div>

                <p className="text-[#4E546C] text-sm sm:text-base leading-relaxed">
                  <strong className="text-[#171B3D]">Gatbandhan AI</strong> rebuilds trust in matchmaking. Mandatory multi-layer verification plus privacy-preserving checks keep fake profiles out while matching real values and life goals.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {[
                    { icon: ShieldCheck, color: '#5366B5', title: '100% Verified Profiles', sub: 'Zero bots, strict identity verification.' },
                    { icon: Lock, color: '#171B3D', title: 'End-to-End Privacy', sub: 'Photos and contact stay masked until mutual intent.' },
                    { icon: Cpu, color: '#5366B5', title: 'AI Compatibility Engine', sub: 'Values and lifestyle matched beyond surface swipes.' },
                    { icon: HeartHandshake, color: '#3F509E', title: 'Curated Intent Matches', sub: '3 high-intent introductions a week, zero noise.' },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <TiltCard key={item.title} className="p-4 rounded-2xl bg-[#ECEFF9]/60 border border-[#D4DBF2] space-y-1">
                        <div className="flex items-center gap-2 text-[#171B3D] font-heading font-bold text-sm">
                          <Icon className="w-4 h-4" style={{ color: item.color }} />
                          <span>{item.title}</span>
                        </div>
                        <p className="text-xs text-[#4E546C]">{item.sub}</p>
                      </TiltCard>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#171B3D] text-white p-8 rounded-2xl shadow-lg">
                <div className="mb-6">
                  <span className="text-xs font-mono text-[#9BA9EA] uppercase tracking-widest font-bold block mb-1">
                    ALPHA ACCESS
                  </span>
                  <h3 className="font-heading font-bold text-xl text-white">
                    Join the Gatbandhan Waitlist
                  </h3>
                  <p className="text-xs text-[#C9D0E6] mt-1">
                    Reserve a founding verified pass among our first 1,000 members.
                  </p>
                </div>

                {gatbandhanSubmitted ? (
                  <motion.div
                    initial={{ scale: 0.94, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.35, ease: BRAND_EASE }}
                    className="p-6 rounded-xl bg-[#5366B5]/30 border border-[#7485CE]/40 text-center space-y-3"
                  >
                    <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                    <div className="font-heading font-bold text-white text-base">
                      You're on the Gatbandhan list!
                    </div>
                    <p className="text-xs text-[#C9D0E6]">
                      We'll send your private invite to {gatbandhanEmail} at launch.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleGatbandhanSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#C9D0E6] mb-1.5">
                        Your Email Address
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-[#9BA9EA] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          required
                          value={gatbandhanEmail}
                          onChange={(e) => setGatbandhanEmail(e.target.value)}
                          placeholder="you@domain.com"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white placeholder-[#9AA2BF] text-sm focus:outline-none focus:border-[#7485CE]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#C9D0E6] mb-1.5">
                        Joining As
                      </label>
                      <select
                        value={gatbandhanRole}
                        onChange={(e) => setGatbandhanRole(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#0F122B] border border-white/15 text-white text-sm focus:outline-none focus:border-[#7485CE]"
                      >
                        <option value="Individual / Early User">Individual Looking for Verified Matchmaking</option>
                        <option value="Parent / Family Member">Family Member Exploring Safe Options</option>
                        <option value="Investor / Strategic Partner">Angel Investor / Strategic Partner</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 px-4 rounded-xl bg-[#5366B5] hover:bg-[#6678C9] text-white font-heading font-bold text-xs uppercase tracking-wider transition-all shadow-electric-glow flex items-center justify-center gap-2"
                    >
                      <span>Request Early Access</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </BrandReveal>
      </section>

      {/* Flagship 2: Middle Bencher */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <BrandReveal delay={0.08}>
          <div className="rounded-3xl bg-white border border-[#DFE3F0] p-5 sm:p-10 lg:p-16 shadow-brand-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-[#5366B5] text-white text-xs font-mono font-bold">
                    FLAGSHIP VENTURE 02
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#ECEFF9] text-[#171B3D] border border-[#D4DBF2] text-xs font-mono font-semibold">
                    Curriculum in Production • Launching Soon
                  </span>
                </div>

                <div>
                  <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-[#171B3D] tracking-tight">
                    Middle Bencher
                  </h2>
                  <div className="text-sm sm:text-base font-heading font-semibold text-[#5366B5] mt-2">
                    Practical Skills for the Real World.
                  </div>
                </div>

                <p className="text-[#4E546C] text-sm sm:text-base leading-relaxed">
                  <strong className="text-[#171B3D]">Middle Bencher</strong> bridges outdated college syllabi and real industry hiring. Learn full-stack engineering, AI workflows, cinema storytelling, and performance marketing by shipping live work.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {[
                    { icon: Code, color: '#5366B5', title: 'Project-First Learning', sub: 'Build real apps, shoots, and live ad funnels.' },
                    { icon: Users, color: '#171B3D', title: 'Practitioner Mentorship', sub: 'Guided directly by Yugam leads.' },
                    { icon: Briefcase, color: '#5366B5', title: 'Verified Portfolio', sub: 'Graduate with 4 production case studies.' },
                    { icon: Flame, color: '#3F509E', title: 'Placement Direct Line', sub: 'Interviews at Yugam & partner brands.' },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <TiltCard key={item.title} className="p-4 rounded-2xl bg-[#ECEFF9]/60 border border-[#D4DBF2] space-y-1">
                        <div className="flex items-center gap-2 text-[#171B3D] font-heading font-bold text-sm">
                          <Icon className="w-4 h-4" style={{ color: item.color }} />
                          <span>{item.title}</span>
                        </div>
                        <p className="text-xs text-[#4E546C]">{item.sub}</p>
                      </TiltCard>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#F2F3F7] p-8 rounded-2xl border border-[#DFE3F0] shadow-brand-sm">
                <div className="mb-6">
                  <span className="text-xs font-mono text-[#5366B5] uppercase tracking-widest font-bold block mb-1">
                    COHORT 01 NOTIFICATION
                  </span>
                  <h3 className="font-heading font-bold text-xl text-[#171B3D]">
                    Get Notified on Launch
                  </h3>
                  <p className="text-xs text-[#4E546C] mt-1">
                    Capped at 50 builders per cohort for direct code & creative reviews.
                  </p>
                </div>

                {middleSubmitted ? (
                  <motion.div
                    initial={{ scale: 0.94, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.35, ease: BRAND_EASE }}
                    className="p-6 rounded-xl bg-[#ECEFF9] border border-[#D4DBF2] text-center space-y-3"
                  >
                    <CheckCircle2 className="w-8 h-8 text-[#5366B5] mx-auto" />
                    <div className="font-heading font-bold text-[#171B3D] text-base">
                      Notification Saved!
                    </div>
                    <p className="text-xs text-[#4E546C]">
                      We'll email syllabus previews to {middleEmail} when Cohort 01 opens.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleMiddleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#171B3D] mb-1.5">
                        Your Email Address
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-[#4E546C] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          required
                          value={middleEmail}
                          onChange={(e) => setMiddleEmail(e.target.value)}
                          placeholder="you@domain.com"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#DFE3F0] text-[#171B3D] placeholder-[#8E95B0] text-sm focus:outline-none focus:border-[#5366B5]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#171B3D] mb-1.5">
                        Primary Track
                      </label>
                      <select
                        value={middleTrack}
                        onChange={(e) => setMiddleTrack(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFE3F0] text-[#171B3D] text-sm focus:outline-none focus:border-[#5366B5]"
                      >
                        <option value="Full-Stack Tech & AI">Full-Stack Web (React, Node, AI)</option>
                        <option value="Video Editing & Cinema Production">Cinema Production & Viral Editing</option>
                        <option value="Performance Marketing & ROAS">Performance Ads & Growth Strategy</option>
                        <option value="All of the above">Full-Stack Operator (All Tracks)</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#5366B5] to-[#171B3D] hover:opacity-95 text-white font-heading font-bold text-xs uppercase tracking-wider transition-all shadow-electric-glow flex items-center justify-center gap-2"
                    >
                      <span>Notify Me on Cohort 01</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </BrandReveal>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-white border border-[#DFE3F0] p-8 sm:p-12 text-center shadow-brand-sm">
          <div className="max-w-2xl mx-auto space-y-4">
            <span className="text-xs font-mono text-[#5366B5] tracking-widest uppercase font-semibold">
              YUGAM R&D ECOSYSTEM
            </span>
            <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#171B3D]">
              Investor, Builder, or Domain Partner?
            </h3>
            <p className="text-xs sm:text-sm text-[#4E546C] leading-relaxed">
              We collaborate with angel syndicates and operators who want to co-build high-trust digital products.
            </p>
            <div className="pt-2">
              <a
                href="mailto:hello@yugam.in?subject=Venture%20Lab%20Inquiry"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#ECEFF9] hover:bg-[#5366B5] hover:text-white text-[#171B3D] font-heading font-semibold text-xs tracking-wider uppercase transition-colors"
              >
                <span>Connect With Yugam R&D</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
