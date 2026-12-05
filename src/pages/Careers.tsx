import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  MapPin,
  ChevronDown,
  CheckCircle2,
  Send,
  Zap,
  Coffee,
  Laptop,
} from 'lucide-react';
import { BrandReveal, TextMaskReveal, TiltCard, BRAND_EASE } from '../components/MotionPrimitives';

export const Careers: React.FC = () => {
  const [openRole, setOpenRole] = useState<number | null>(0);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [selectedRole, setSelectedRole] = useState('Videographer & Reel Editor');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [coverNote, setCoverNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName || !applicantEmail || !portfolioUrl) return;
    setSubmitted(true);
  };

  const roles = [
    {
      title: 'Videographer & Reel Editor',
      type: 'Full-Time',
      location: 'Noida HQ (Shoots in Delhi NCR)',
      salary: '₹35,000 – ₹60,000 / mo + Incentives',
      description:
        'Operate cinema cameras, studio lighting, and sound gear on shoots across Delhi NCR and cut high-retention short-form reels.',
      responsibilities: [
        'Direct and film on-location multi-cam shoots.',
        'Edit vertical reels with kinetic typography and SFX.',
        'Script viral 3-second visual hooks with growth strategists.',
      ],
      requirements: [
        'Premiere Pro, After Effects, or DaVinci Resolve.',
        'Portfolio of high-retention vertical reels.',
      ],
    },
    {
      title: 'Performance Marketing Specialist (Meta & Google Ads)',
      type: 'Full-Time',
      location: 'Noida HQ / Hybrid',
      salary: '₹40,000 – ₹75,000 / mo + ROAS Bonuses',
      description:
        'Scale paid budgets across Meta and Google Search/Shopping for D2C and B2B clients with rigorous split testing.',
      responsibilities: [
        'Architect and optimize Meta & Google Search campaigns.',
        'Run weekly creative A/B testing alongside video editors.',
        'Deliver live ROAS and CPL unit-economics audits.',
      ],
      requirements: [
        '2+ years managing ₹5L+/month ad budgets profitably.',
        'Strong command of GA4, Tag Manager, and Meta Pixel.',
      ],
    },
    {
      title: 'Full-Stack Web Developer (React / Next.js / Node)',
      type: 'Full-Time',
      location: 'Hybrid / Noida HQ',
      salary: '₹45,000 – ₹80,000 / mo + Equity Option',
      description:
        'Craft fluid, sub-second client storefronts and ship proprietary products inside Yugam Innovation Lab.',
      responsibilities: [
        'Build responsive web apps with React, Next.js & Tailwind.',
        'Optimize pages for 95+ Core Web Vitals.',
        'Integrate CRM APIs, payment gateways & CMS workflows.',
      ],
      requirements: [
        'Strong TypeScript, React 18, and Framer Motion skills.',
        'Public GitHub or deployed production portfolio.',
      ],
    },
    {
      title: 'Social Media & Content Strategist',
      type: 'Full-Time',
      location: 'Noida HQ',
      salary: '₹30,000 – ₹50,000 / mo',
      description:
        'Own editorial calendars, reel hooks, and organic community funnels for ambitious consumer brands.',
      responsibilities: [
        'Draft 30-day calendars, carousel copy & reel scripts.',
        'Manage daily stories, polls, and DM conversion flows.',
      ],
      requirements: [
        'Sharp copywriting in English and conversational Hindi.',
        'Proven track record growing social accounts organically.',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#F2F3F7] text-[#171B3D] overflow-x-clip">
      <section className="relative pt-12 pb-14 md:pt-24 md:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center overflow-hidden">
        <div
          aria-hidden="true"
          className="brand-orb brand-orb-slow absolute top-10 left-1/2 -translate-x-1/2 w-[620px] h-[280px] bg-[#5366B5]/15 blur-[120px] rounded-full pointer-events-none"
        />

        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECEFF9] border border-[#D4DBF2] text-[#5366B5] text-xs font-mono font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[#5366B5]" />
            <span>WE ARE HIRING IN NOIDA // JOIN THE STUDIO</span>
          </div>

          <h1 className="font-heading font-extrabold text-4xl sm:text-6xl text-[#171B3D] tracking-tight leading-tight">
            <TextMaskReveal>Build Brands. Ship Products.</TextMaskReveal>{' '}
            <TextMaskReveal delay={0.14}>
              <span className="bg-gradient-to-r from-[#5366B5] to-[#171B3D] bg-clip-text text-transparent pr-1">
                Grow With Yugam.
              </span>
            </TextMaskReveal>
          </h1>

          <p className="text-[#4E546C] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Work directly on fast-scaling brands and build original AI & EdTech ventures inside Yugam Innovation Lab.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto text-left">
          {[
            {
              icon: <Zap className="w-5 h-5 text-[#5366B5]" />,
              title: 'Extreme Autonomy',
              desc: 'Clear revenue and creative goals with real room to experiment and ship wins fast.',
            },
            {
              icon: <Laptop className="w-5 h-5 text-[#171B3D]" />,
              title: 'Agency + Venture Hybrid',
              desc: 'Work across client brands plus Gatbandhan AI and Middle Bencher.',
            },
            {
              icon: <Coffee className="w-5 h-5 text-[#5366B5]" />,
              title: 'Modern Studio in Noida',
              desc: 'Cinema gear, collaborative desks, fast machines, and zero corporate drag.',
            },
          ].map((c, idx) => (
            <BrandReveal key={c.title} delay={idx * 0.08}>
              <TiltCard className="h-full p-6 rounded-3xl bg-white border border-[#DFE3F0] shadow-brand-sm">
                <div className="w-10 h-10 rounded-xl bg-[#ECEFF9] flex items-center justify-center mb-4">
                  {c.icon}
                </div>
                <h3 className="font-heading font-bold text-lg text-[#171B3D] mb-2">{c.title}</h3>
                <p className="text-xs text-[#4E546C] leading-relaxed">{c.desc}</p>
              </TiltCard>
            </BrandReveal>
          ))}
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-mono text-[#5366B5] uppercase tracking-widest font-bold block mb-1">
                OPEN POSITIONS
              </span>
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#171B3D]">
                Explore Available Roles
              </h2>
            </div>

            <div className="space-y-4">
              {roles.map((role, idx) => {
                const isOpen = openRole === idx;
                return (
                  <div
                    key={role.title}
                    className="rounded-3xl bg-white border border-[#DFE3F0] shadow-brand-sm overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenRole(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full p-6 text-left flex items-start justify-between gap-4"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-[#ECEFF9] text-[#5366B5] border border-[#D4DBF2] font-semibold">
                            {role.type}
                          </span>
                          <span className="text-xs font-mono text-[#4E546C] flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {role.location}
                          </span>
                        </div>
                        <h3 className="font-heading font-bold text-lg text-[#171B3D]">
                          {role.title}
                        </h3>
                        <div className="text-xs text-emerald-600 font-mono font-semibold mt-1">
                          {role.salary}
                        </div>
                      </div>

                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.22 }}
                        className="mt-2 shrink-0"
                      >
                        <ChevronDown className="w-5 h-5 text-[#5366B5]" />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: BRAND_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 pt-3 border-t border-[#ECEFF9] space-y-4 text-xs sm:text-sm text-[#4E546C]">
                            <p className="leading-relaxed">{role.description}</p>
                            <div>
                              <strong className="text-[#171B3D] block mb-1.5 font-heading">
                                Key Responsibilities:
                              </strong>
                              <ul className="space-y-1 list-disc pl-4 text-xs">
                                {role.responsibilities.map((r) => (
                                  <li key={r}>{r}</li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <strong className="text-[#171B3D] block mb-1.5 font-heading">
                                Requirements:
                              </strong>
                              <ul className="space-y-1 list-disc pl-4 text-xs">
                                {role.requirements.map((req) => (
                                  <li key={req}>{req}</li>
                                ))}
                              </ul>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedRole(role.title);
                                document
                                  .getElementById('application-form')
                                  ?.scrollIntoView({ behavior: 'smooth' });
                              }}
                              className="px-4 py-2 rounded-xl bg-[#ECEFF9] hover:bg-[#5366B5] text-[#171B3D] hover:text-white border border-[#D4DBF2] text-xs font-heading font-semibold transition-colors"
                            >
                              Apply For This Role →
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            id="application-form"
            className="lg:col-span-5 bg-white p-8 rounded-3xl border border-[#DFE3F0] shadow-brand-md lg:sticky lg:top-28"
          >
            <div className="mb-6">
              <span className="text-xs font-mono text-[#5366B5] uppercase tracking-widest font-bold block mb-1">
                FAST-TRACK APPLICATION
              </span>
              <h3 className="font-heading font-bold text-xl text-[#171B3D]">
                Submit Your Candidacy
              </h3>
              <p className="text-xs text-[#4E546C] mt-1">
                Reviewed within 48 business hours.
              </p>
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-[#ECEFF9] border border-[#D4DBF2] text-center space-y-3">
                <CheckCircle2 className="w-8 h-8 text-[#5366B5] mx-auto" />
                <div className="font-heading font-bold text-[#171B3D] text-lg">
                  Application Received!
                </div>
                <p className="text-xs text-[#4E546C]">
                  Thanks, {applicantName}. Our team received your portfolio for{' '}
                  <strong>{selectedRole}</strong> and will reply via {applicantEmail}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleApply} className="space-y-4">
                <input
                  type="text"
                  required
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  placeholder="Full Name *"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F2F3F7] border border-[#DFE3F0] text-[#171B3D] text-xs focus:outline-none focus:border-[#5366B5]"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="email"
                    required
                    value={applicantEmail}
                    onChange={(e) => setApplicantEmail(e.target.value)}
                    placeholder="Email Address *"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F2F3F7] border border-[#DFE3F0] text-[#171B3D] text-xs focus:outline-none focus:border-[#5366B5]"
                  />
                  <input
                    type="tel"
                    required
                    value={applicantPhone}
                    onChange={(e) => setApplicantPhone(e.target.value)}
                    placeholder="Phone / WhatsApp *"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F2F3F7] border border-[#DFE3F0] text-[#171B3D] text-xs focus:outline-none focus:border-[#5366B5]"
                  />
                </div>
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2F3F7] border border-[#DFE3F0] text-[#171B3D] text-xs focus:outline-none focus:border-[#5366B5]"
                >
                  {roles.map((r) => (
                    <option key={r.title} value={r.title}>
                      {r.title}
                    </option>
                  ))}
                  <option value="General Candidacy">General Candidacy / Other</option>
                </select>
                <input
                  type="url"
                  required
                  value={portfolioUrl}
                  onChange={(e) => setPortfolioUrl(e.target.value)}
                  placeholder="Portfolio / GitHub / Reel Drive URL *"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F2F3F7] border border-[#DFE3F0] text-[#171B3D] text-xs focus:outline-none focus:border-[#5366B5]"
                />
                <textarea
                  rows={3}
                  value={coverNote}
                  onChange={(e) => setCoverNote(e.target.value)}
                  placeholder="What are you most proud of building or shooting recently?"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F2F3F7] border border-[#DFE3F0] text-[#171B3D] text-xs focus:outline-none focus:border-[#5366B5]"
                />
                <button
                  type="submit"
                  className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#5366B5] to-[#171B3D] text-white font-heading font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-electric-glow"
                >
                  <span>Submit Application</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
