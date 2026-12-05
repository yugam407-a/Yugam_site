import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Zap, Layers, ArrowRight, Cpu, CheckCircle2, Workflow } from 'lucide-react';
import { BrandReveal, TextMaskReveal, TiltCard } from '../components/MotionPrimitives';
import { BrandMarkShowcase } from '../components/BrandMarkShowcase';

export const About: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Audit & Strategic Architecture',
      duration: 'Days 1 – 3',
      description:
        'We dissect your digital presence, margins, and competitor blindspots to engineer a measurable growth thesis.',
      deliverables: ['Full footprint review', 'Funnel leak diagnosis', 'Content & paid roadmap'],
    },
    {
      num: '02',
      title: 'Web & Funnel Infrastructure',
      duration: 'Days 4 – 14',
      description:
        'Sub-second React storefronts and landing pages built specifically for brand trust and frictionless inquiries.',
      deliverables: ['Bespoke UI/UX build', 'Core Web Vitals 95+', 'CRM & event telemetry'],
    },
    {
      num: '03',
      title: 'Content Shoot & Production',
      duration: 'Days 7 – 20',
      description:
        'Our cinema crew arrives on-site in Noida / Delhi NCR to script, light, film, and edit high-retention Reels.',
      deliverables: ['4K cinema & wireless audio', 'Hook-driven scripting', 'Crisp colour grading'],
    },
    {
      num: '04',
      title: 'Paid Ads & Scale',
      duration: 'Ongoing Sprints',
      description:
        'Synchronized Google & Meta campaigns with continuous A/B creative testing to lower CPL and scale ROAS.',
      deliverables: ['Multi-channel ad funnels', 'Weekly margin audits', 'Bi-weekly creative refreshes'],
    },
  ];

  const values = [
    {
      icon: <Zap className="w-6 h-6 text-[#5366B5]" />,
      title: 'Execution Over Hype',
      description:
        'Zero vanity slide decks. Every sprint ties directly to qualified inquiries, conversion rate, and net margin.',
    },
    {
      icon: <Layers className="w-6 h-6 text-[#171B3D]" />,
      title: 'Full-Stack Ownership',
      description:
        'No blame games between freelancers. One team owns the entire pipeline from video script to paid conversion.',
    },
    {
      icon: <Cpu className="w-6 h-6 text-[#5366B5]" />,
      title: 'Relentless Innovation',
      description:
        'Through Yugam Innovation Lab, we build proprietary AI & EdTech products, keeping our growth stack ahead.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F2F3F7] text-[#171B3D] overflow-x-clip">
      <section className="relative pt-12 pb-10 md:pt-24 md:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        <div
          aria-hidden="true"
          className="brand-orb brand-orb-slow absolute top-10 left-1/2 -translate-x-1/2 w-[620px] h-[300px] bg-[#5366B5]/15 blur-[120px] rounded-full pointer-events-none"
        />

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECEFF9] border border-[#D4DBF2] text-[#5366B5] text-xs font-mono font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[#5366B5]" />
            <span>01 / THE STORY BEHIND YUGAM</span>
          </div>

          <h1 className="font-heading font-extrabold text-4xl sm:text-6xl text-[#171B3D] tracking-tight leading-tight">
            <TextMaskReveal>Your Business. Our Focus.</TextMaskReveal>{' '}
            <TextMaskReveal delay={0.14}>
              <span className="bg-gradient-to-r from-[#5366B5] to-[#171B3D] bg-clip-text text-transparent pr-1">
                Your Next Level.
              </span>
            </TextMaskReveal>
          </h1>

          <p className="text-[#4E546C] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            <strong className="text-[#171B3D]">YUGAM</strong> means an era or a new age — a new chapter of opportunity, transformation, and growth for every business.
          </p>
        </div>

        <BrandReveal delay={0.12}>
          <div className="mt-14 rounded-3xl bg-white border border-[#DFE3F0] p-8 sm:p-12 lg:p-16 max-w-5xl mx-auto shadow-brand-md">
            <div className="max-w-3xl space-y-6">
              <span className="text-xs font-mono text-[#5366B5] font-bold uppercase tracking-widest block">
                THE FRAGMENTATION PROBLEM
              </span>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#171B3D]">
                Why Traditional Agency Models Are Broken
              </h2>
              <p className="text-[#4E546C] text-sm sm:text-base leading-relaxed">
                Growing brands used to juggle four disconnected vendors: a web developer, a cameraman, a social scheduler, and an ad buyer—none of whom spoke the same language.
              </p>
              <div className="p-6 rounded-2xl bg-[#ECEFF9] border border-[#D4DBF2]">
                <div className="font-heading font-bold text-[#171B3D] text-base mb-1">
                  The Yugam Antidote: Unified Synergy
                </div>
                <p className="text-xs sm:text-sm text-[#4E546C] leading-relaxed">
                  Born in Noida, Yugam unites software engineering, cinema shoots, social craft, and paid acquisition in one studio—putting your business at the centre and helping it move forward.
                </p>
              </div>
            </div>
          </div>
        </BrandReveal>
      </section>

      {/* Interactive Logo Story from Brand Presentation */}
      <BrandMarkShowcase />

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <BrandReveal>
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-mono text-[#5366B5] font-bold uppercase tracking-widest block mb-2">
              WHAT WE STAND FOR
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#171B3D] tracking-tight">
              Our Operating Principles
            </h2>
          </div>
        </BrandReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((val, idx) => (
            <BrandReveal key={val.title} delay={idx * 0.08}>
              <TiltCard className="h-full rounded-3xl bg-white border border-[#DFE3F0] p-8 shadow-brand-sm">
                <div className="w-12 h-12 rounded-2xl bg-[#ECEFF9] border border-[#D4DBF2] flex items-center justify-center mb-6">
                  {val.icon}
                </div>
                <h3 className="font-heading font-bold text-xl text-[#171B3D] mb-3">{val.title}</h3>
                <p className="text-xs sm:text-sm text-[#4E546C] leading-relaxed">
                  {val.description}
                </p>
              </TiltCard>
            </BrandReveal>
          ))}
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#DFE3F0]">
        <BrandReveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECEFF9] border border-[#D4DBF2] text-[#5366B5] text-xs font-mono font-semibold mb-3">
              <Workflow className="w-3.5 h-3.5 text-[#5366B5]" />
              <span>HOW WE OPERATE</span>
            </div>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#171B3D] tracking-tight">
              The 4-Step Acceleration Framework
            </h2>
          </div>
        </BrandReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <BrandReveal key={step.num} delay={idx * 0.07}>
              <TiltCard className="h-full rounded-3xl bg-white border border-[#DFE3F0] p-6 shadow-brand-sm">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-heading font-extrabold text-3xl text-[#5366B5]">
                      {step.num}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#ECEFF9] border border-[#D4DBF2] text-[#171B3D] font-medium">
                      {step.duration}
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-lg text-[#171B3D] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#4E546C] leading-relaxed mb-6">{step.description}</p>
                </div>

                <div className="space-y-1.5 pt-4 border-t border-[#ECEFF9]">
                  {step.deliverables.map((del) => (
                    <div key={del} className="flex items-center gap-1.5 text-[11px] text-[#171B3D]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#5366B5] shrink-0" />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </TiltCard>
            </BrandReveal>
          ))}
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <BrandReveal>
          <div className="rounded-3xl bg-[#171B3D] text-white p-8 sm:p-12 lg:p-16 shadow-brand-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <span className="text-xs font-mono text-[#9BA9EA] font-bold uppercase tracking-widest block">
                  NOIDA TECH & CREATIVE HUB
                </span>
                <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white">
                  Rooted in Noida. Scaling Across India.
                </h2>
                <p className="text-[#C9D0E6] text-sm sm:text-base leading-relaxed">
                  Our Sector 62 studio houses our engineering station, editing suites, and cinema rig—letting us brainstorm, shoot, code, and ship together every single day.
                </p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <Link
                  to="/contact"
                  className="px-8 py-4 rounded-xl bg-[#5366B5] hover:bg-[#6678C9] text-white font-heading font-semibold text-xs uppercase tracking-wider shadow-electric-glow transition-all inline-flex items-center gap-2"
                >
                  <span>Visit Our Studio</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </BrandReveal>
      </section>
    </div>
  );
};
