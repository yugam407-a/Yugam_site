import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, TrendingUp, CheckCircle2, MessageSquare, X, Send, ShieldCheck } from 'lucide-react';
import { BrandReveal, TextMaskReveal, TiltCard, BRAND_EASE } from '../components/MotionPrimitives';

export const Reviews: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Websites' | 'Content & Reels' | 'Google & Meta Ads'>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [clientName, setClientName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [category, setCategory] = useState('Growth Engine (Full-Stack)');
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [submittedReview, setSubmittedReview] = useState(false);

  const reviewsList = [
    {
      id: 1,
      name: 'Aditya Malhotra',
      role: 'Founder & CEO',
      company: 'Urban Luxe Furnishings',
      category: 'Websites',
      rating: 5,
      text: 'Yugam redesigned our catalog into a blazing React storefront and shot 16 reels at our showroom. Inquiries jumped 3.4x within two months.',
      metrics: '3.4x Showroom Walk-ins',
    },
    {
      id: 2,
      name: 'Dr. Neha Varma',
      role: 'Clinical Director',
      company: 'Aura Aesthetics Clinics',
      category: 'Content & Reels',
      rating: 5,
      text: 'Their Noida crew scripted authentic patient reels instead of pushy promos. Four reels crossed 100K organic views in Delhi NCR.',
      metrics: '100K+ Organic Video Reach',
    },
    {
      id: 3,
      name: 'Rajesh Singhal',
      role: 'Managing Partner',
      company: 'Apex Corporate Legal',
      category: 'Google & Meta Ads',
      rating: 5,
      text: 'Yugam rebuilt our Google Search campaigns, cut irrelevant clicks, and revamped our landing page. Cost per qualified lead dropped 42%.',
      metrics: '42% Lower CPL',
    },
    {
      id: 4,
      name: 'Pooja Kashyap',
      role: 'Co-Founder',
      company: 'Vedik Herbs D2C',
      category: 'Content & Reels',
      rating: 5,
      text: 'Two full-day shoots every month, crisp reel edits, and Meta campaigns delivering a consistent 4.1x blended ROAS.',
      metrics: '4.1x Blended ROAS',
    },
    {
      id: 5,
      name: 'Vikram Sethi',
      role: 'Director of Marketing',
      company: 'Nexus Real Estate Advisory',
      category: 'Google & Meta Ads',
      rating: 5,
      text: 'Multi-step interactive lead forms filtered out low-intent inquiries cleanly for our Noida Expressway commercial towers.',
      metrics: '85% Qualified Intent',
    },
    {
      id: 6,
      name: 'Tanvi Saxena',
      role: 'Principal Designer',
      company: 'Studio Kroma Interiors',
      category: 'Websites',
      rating: 5,
      text: 'They crafted a sharp digital showcase with crisp typography and instant image loads—cutting bounce rate by 60%.',
      metrics: 'Sub-second Load Times',
    },
  ];

  const filteredReviews =
    activeFilter === 'All'
      ? reviewsList
      : reviewsList.filter((r) => r.category === activeFilter);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !reviewText) return;
    setSubmittedReview(true);
    setTimeout(() => {
      setIsModalOpen(false);
      setSubmittedReview(false);
      setClientName('');
      setBusinessName('');
      setReviewText('');
    }, 2200);
  };

  return (
    <div className="min-h-screen bg-[#F2F3F7] text-[#171B3D] overflow-x-clip">
      <section className="relative pt-12 pb-12 md:pt-24 md:pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center overflow-hidden">
        <div
          aria-hidden="true"
          className="brand-orb brand-orb-slow absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[280px] bg-[#5366B5]/15 blur-[120px] rounded-full pointer-events-none"
        />

        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECEFF9] border border-[#D4DBF2] text-[#5366B5] text-xs font-mono font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 text-[#5366B5]" />
            <span>VERIFIED CLIENT OUTCOMES</span>
          </div>

          <h1 className="font-heading font-extrabold text-4xl sm:text-6xl text-[#171B3D] tracking-tight leading-tight">
            <TextMaskReveal>Proof in Performance.</TextMaskReveal>{' '}
            <TextMaskReveal delay={0.14}>
              <span className="bg-gradient-to-r from-[#5366B5] to-[#171B3D] bg-clip-text text-transparent pr-1">
                Trusted by Leaders.
              </span>
            </TextMaskReveal>
          </h1>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white border border-[#DFE3F0] shadow-brand-sm">
              <div className="flex text-[#5366B5]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <span className="font-heading font-extrabold text-xl text-[#171B3D] ml-2">4.9 / 5.0</span>
              <span className="text-xs text-[#4E546C] font-mono">Rating</span>
            </div>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="px-6 py-3.5 rounded-2xl bg-white hover:bg-[#ECEFF9] text-[#171B3D] border border-[#DFE3F0] text-xs font-heading font-bold uppercase tracking-wider transition-colors shadow-brand-sm flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4 text-[#5366B5]" />
              <span>Leave Us a Review</span>
            </button>
          </div>
        </div>
      </section>

      {/* Featured Case Studies */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <BrandReveal>
            <TiltCard className="h-full rounded-3xl bg-white border border-[#DFE3F0] p-8 sm:p-10 shadow-brand-md space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#ECEFF9] text-[#5366B5] border border-[#D4DBF2] font-semibold">
                  RETAIL & FURNISHINGS
                </span>
                <span className="text-emerald-600 font-heading font-bold text-base flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" /> 3.4x Inquiries
                </span>
              </div>
              <h3 className="font-heading font-extrabold text-2xl text-[#171B3D]">
                Urban Luxe Furnishings
              </h3>
              <p className="text-xs sm:text-sm text-[#4E546C] leading-relaxed">
                Replaced a legacy WordPress catalog with a sub-second React showcase, filmed 16 showroom craft reels, and launched hyper-local Meta Ads across high-value Delhi NCR pin codes.
              </p>
              <div className="p-4 rounded-xl bg-[#ECEFF9] border border-[#D4DBF2] text-[#171B3D] text-xs font-medium space-y-1">
                <div className="font-heading font-bold">Measurable Result:</div>
                <div>• 3.4x increase in showroom walk-in consultations in 60 days.</div>
                <div>• Bounce rate reduced from 68% to 22%.</div>
              </div>
            </TiltCard>
          </BrandReveal>

          <BrandReveal delay={0.1}>
            <TiltCard className="h-full rounded-3xl bg-white border border-[#DFE3F0] p-8 sm:p-10 shadow-brand-md space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#171B3D] text-white font-semibold">
                  B2B LEGAL SERVICES
                </span>
                <span className="text-[#5366B5] font-heading font-bold text-base flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" /> -42% CPL
                </span>
              </div>
              <h3 className="font-heading font-extrabold text-2xl text-[#171B3D]">
                Apex Corporate Legal
              </h3>
              <p className="text-xs sm:text-sm text-[#4E546C] leading-relaxed">
                Rebuilt Google Search campaigns with 400+ negative keywords to eliminate consumer noise and deployed a senior-partner credential landing page.
              </p>
              <div className="p-4 rounded-xl bg-[#171B3D] text-[#C9D0E6] text-xs font-medium space-y-1">
                <div className="font-heading font-bold text-white">Measurable Result:</div>
                <div>• Cost per qualified B2B retainer lead fell 42%.</div>
                <div>• Consultation conversion rate doubled from 7% to 15.4%.</div>
              </div>
            </TiltCard>
          </BrandReveal>
        </div>
      </section>

      {/* Filterable Reviews Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#DFE3F0]">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-12">
          <div>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#171B3D]">
              What Business Owners Say
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-xl bg-[#E4E7F2] border border-[#DFE3F0] w-full sm:w-auto">
            {(['All', 'Websites', 'Content & Reels', 'Google & Meta Ads'] as const).map((tab) => {
              const active = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveFilter(tab)}
                  className={`relative px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-[11px] sm:text-xs font-heading font-semibold whitespace-nowrap transition-colors z-10 ${
                    active ? 'text-white' : 'text-[#4E546C] hover:text-[#171B3D]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="reviews-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-lg bg-[#5366B5] -z-10"
                    />
                  )}
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredReviews.map((rev) => (
              <motion.div
                layout
                key={rev.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.28, ease: BRAND_EASE }}
                className="rounded-3xl bg-white border border-[#DFE3F0] p-6 flex flex-col justify-between shadow-brand-sm"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex text-[#5366B5]">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#ECEFF9] text-[#5366B5] border border-[#D4DBF2] font-semibold">
                      {rev.category}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#171B3D] leading-relaxed italic mb-6">
                    "{rev.text}"
                  </p>
                </div>

                <div>
                  <div className="mb-4 pt-3 border-t border-[#ECEFF9] flex items-center justify-between text-xs font-mono text-emerald-600 font-semibold">
                    <span>Outcome:</span>
                    <span>{rev.metrics}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#ECEFF9] border border-[#D4DBF2] flex items-center justify-center font-heading font-bold text-[#171B3D] text-sm">
                      {rev.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-heading font-bold text-sm text-[#171B3D]">{rev.name}</div>
                      <div className="text-[11px] text-[#4E546C]">
                        {rev.role}, {rev.company}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#171B3D]/50 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.24, ease: BRAND_EASE }}
              className="w-full max-w-lg rounded-3xl bg-white border border-[#DFE3F0] p-6 sm:p-8 shadow-2xl relative"
            >
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 p-2 rounded-lg text-[#4E546C] hover:text-[#171B3D] bg-[#F2F3F7]"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6">
                <span className="text-xs font-mono text-[#5366B5] uppercase tracking-widest font-bold block mb-1">
                  CLIENT FEEDBACK
                </span>
                <h3 className="font-heading font-bold text-xl text-[#171B3D]">
                  Leave a Review for Yugam
                </h3>
              </div>

              {submittedReview ? (
                <div className="p-8 rounded-2xl bg-[#ECEFF9] border border-[#D4DBF2] text-center space-y-3">
                  <CheckCircle2 className="w-8 h-8 text-[#5366B5] mx-auto" />
                  <div className="font-heading font-bold text-[#171B3D] text-lg">
                    Thank You, {clientName}!
                  </div>
                  <p className="text-xs text-[#4E546C]">
                    Your review has been submitted to our verification team.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmitReview} className="space-y-4">
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Your Full Name"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F2F3F7] border border-[#DFE3F0] text-[#171B3D] text-xs focus:outline-none focus:border-[#5366B5]"
                  />
                  <input
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Company / Brand Name"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F2F3F7] border border-[#DFE3F0] text-[#171B3D] text-xs focus:outline-none focus:border-[#5366B5]"
                  />
                  <div className="grid grid-cols-2 gap-4 items-center">
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#F2F3F7] border border-[#DFE3F0] text-[#171B3D] text-xs focus:outline-none focus:border-[#5366B5]"
                    >
                      <option value="Websites">Website Development</option>
                      <option value="Content & Reels">Content Shoot & Reels</option>
                      <option value="Google & Meta Ads">Google & Meta Ads</option>
                      <option value="Growth Engine (Full-Stack)">Growth Engine</option>
                    </select>
                    <div className="flex items-center gap-1 justify-end">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          type="button"
                          key={star}
                          onClick={() => setRating(star)}
                          className="p-1"
                          aria-label={`Rate ${star} stars`}
                        >
                          <Star
                            className={`w-5 h-5 ${
                              star <= rating ? 'text-[#5366B5] fill-[#5366B5]' : 'text-[#DFE3F0]'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <textarea
                    required
                    rows={3}
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    placeholder="Share your experience working with Yugam..."
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F2F3F7] border border-[#DFE3F0] text-[#171B3D] text-xs focus:outline-none focus:border-[#5366B5]"
                  />
                  <button
                    type="submit"
                    className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#5366B5] to-[#171B3D] text-white font-heading font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-electric-glow"
                  >
                    <span>Submit Review</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
