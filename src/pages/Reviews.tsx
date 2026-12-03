import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, TrendingUp, CheckCircle2, MessageSquare, X, Send, ShieldCheck } from 'lucide-react';
import { WarmReveal, TextMaskReveal, TiltCard, WARM_EASE } from '../components/MotionPrimitives';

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
      text: 'They crafted a warm, tactile architectural showcase with crisp typography and instant image loads—cutting bounce rate by 60%.',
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
    <div className="min-h-screen bg-[#FAF6F0] text-[#1C1917] overflow-x-hidden">
      <section className="relative pt-16 pb-16 md:pt-24 md:pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <div
          aria-hidden="true"
          className="warm-orb warm-orb-slow absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[280px] bg-[#D97706]/12 blur-[120px] rounded-full pointer-events-none"
        />

        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECFCCB] border border-[#BEF264] text-[#3F6212] text-xs font-mono font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 text-[#4D7C0F]" />
            <span>VERIFIED CLIENT OUTCOMES</span>
          </div>

          <h1 className="font-heading font-extrabold text-4xl sm:text-6xl text-[#1C1917] tracking-tight leading-tight">
            <TextMaskReveal>Proof in Performance.</TextMaskReveal>{' '}
            <TextMaskReveal delay={0.14}>
              <span className="font-serif-editorial italic font-semibold bg-gradient-to-r from-[#D95D39] to-[#D97706] bg-clip-text text-transparent pr-1">
                Trusted by Leaders.
              </span>
            </TextMaskReveal>
          </h1>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#FFFDF9] border border-[#E7DFD3] shadow-warm-sm">
              <div className="flex text-[#F59E0B]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <span className="font-heading font-extrabold text-xl text-[#1C1917] ml-2">4.9 / 5.0</span>
              <span className="text-xs text-[#78716C] font-mono">Rating</span>
            </div>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="px-6 py-3.5 rounded-2xl bg-[#FFFDF9] hover:bg-[#F3ECE1] text-[#1C1917] border border-[#E7DFD3] text-xs font-heading font-bold uppercase tracking-wider transition-colors shadow-warm-sm flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4 text-[#D95D39]" />
              <span>Leave Us a Review</span>
            </button>
          </div>
        </div>
      </section>

      {/* Featured Case Studies */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <WarmReveal>
            <TiltCard className="h-full rounded-3xl bg-[#FFFDF9] border border-[#E7DFD3] p-8 sm:p-10 shadow-warm-md space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#FCEEE9] text-[#B84322] border border-[#F5CBBF] font-semibold">
                  RETAIL & FURNISHINGS
                </span>
                <span className="text-[#4D7C0F] font-heading font-bold text-base flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" /> 3.4x Inquiries
                </span>
              </div>
              <h3 className="font-heading font-extrabold text-2xl text-[#1C1917]">
                Urban Luxe Furnishings
              </h3>
              <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                Replaced a legacy WordPress catalog with a sub-second React showcase, filmed 16 showroom craft reels, and launched hyper-local Meta Ads across high-value Delhi NCR pin codes.
              </p>
              <div className="p-4 rounded-xl bg-[#ECFCCB] border border-[#BEF264] text-[#3F6212] text-xs font-medium space-y-1">
                <div className="font-heading font-bold text-[#1C1917]">Measurable Result:</div>
                <div>• 3.4x increase in showroom walk-in consultations in 60 days.</div>
                <div>• Bounce rate reduced from 68% to 22%.</div>
              </div>
            </TiltCard>
          </WarmReveal>

          <WarmReveal delay={0.1}>
            <TiltCard className="h-full rounded-3xl bg-[#FFFDF9] border border-[#E7DFD3] p-8 sm:p-10 shadow-warm-md space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#FEF3C7] text-[#92400E] border border-[#FCD34D] font-semibold">
                  B2B LEGAL SERVICES
                </span>
                <span className="text-[#D95D39] font-heading font-bold text-base flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" /> -42% CPL
                </span>
              </div>
              <h3 className="font-heading font-extrabold text-2xl text-[#1C1917]">
                Apex Corporate Legal
              </h3>
              <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                Rebuilt Google Search campaigns with 400+ negative keywords to eliminate consumer noise and deployed a senior-partner credential landing page.
              </p>
              <div className="p-4 rounded-xl bg-[#FEF3C7] border border-[#FCD34D] text-[#92400E] text-xs font-medium space-y-1">
                <div className="font-heading font-bold text-[#1C1917]">Measurable Result:</div>
                <div>• Cost per qualified B2B retainer lead fell 42%.</div>
                <div>• Consultation conversion rate doubled from 7% to 15.4%.</div>
              </div>
            </TiltCard>
          </WarmReveal>
        </div>
      </section>

      {/* Filterable Reviews Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#E7DFD3]">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-12">
          <div>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#1C1917]">
              What Business Owners Say
            </h2>
          </div>

          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#F3ECE1] border border-[#E7DFD3] overflow-x-auto max-w-full">
            {(['All', 'Websites', 'Content & Reels', 'Google & Meta Ads'] as const).map((tab) => {
              const active = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveFilter(tab)}
                  className={`relative px-4 py-2 rounded-lg text-xs font-heading font-semibold whitespace-nowrap transition-colors z-10 ${
                    active ? 'text-white' : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="reviews-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-lg bg-[#D95D39] -z-10"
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
                transition={{ duration: 0.28, ease: WARM_EASE }}
                className="rounded-3xl bg-[#FFFDF9] border border-[#E7DFD3] p-6 flex flex-col justify-between shadow-warm-sm"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex text-[#F59E0B]">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#FAF6F0] text-[#57534E] border border-[#E7DFD3] font-semibold">
                      {rev.category}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#1C1917] leading-relaxed italic mb-6">
                    "{rev.text}"
                  </p>
                </div>

                <div>
                  <div className="mb-4 pt-3 border-t border-[#EFE7DA] flex items-center justify-between text-xs font-mono text-[#4D7C0F] font-semibold">
                    <span>Outcome:</span>
                    <span>{rev.metrics}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FCEEE9] to-[#FEF3C7] border border-[#E7DFD3] flex items-center justify-center font-heading font-bold text-[#B84322] text-sm">
                      {rev.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-heading font-bold text-sm text-[#1C1917]">{rev.name}</div>
                      <div className="text-[11px] text-[#78716C]">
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
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1917]/40 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.24, ease: WARM_EASE }}
              className="w-full max-w-lg rounded-3xl bg-[#FFFDF9] border border-[#E7DFD3] p-6 sm:p-8 shadow-2xl relative"
            >
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 p-2 rounded-lg text-[#57534E] hover:text-[#1C1917] bg-[#F3ECE1]"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6">
                <span className="text-xs font-mono text-[#D95D39] uppercase tracking-widest font-bold block mb-1">
                  CLIENT FEEDBACK
                </span>
                <h3 className="font-heading font-bold text-xl text-[#1C1917]">
                  Leave a Review for Yugam
                </h3>
              </div>

              {submittedReview ? (
                <div className="p-8 rounded-2xl bg-[#ECFCCB] border border-[#BEF264] text-center space-y-3">
                  <CheckCircle2 className="w-8 h-8 text-[#4D7C0F] mx-auto" />
                  <div className="font-heading font-bold text-[#1C1917] text-lg">
                    Thank You, {clientName}!
                  </div>
                  <p className="text-xs text-[#3F6212]">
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
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#E7DFD3] text-[#1C1917] text-xs focus:outline-none focus:border-[#D95D39]"
                  />
                  <input
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Company / Brand Name"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#E7DFD3] text-[#1C1917] text-xs focus:outline-none focus:border-[#D95D39]"
                  />
                  <div className="grid grid-cols-2 gap-4 items-center">
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#E7DFD3] text-[#1C1917] text-xs focus:outline-none focus:border-[#D95D39]"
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
                              star <= rating ? 'text-[#F59E0B] fill-[#F59E0B]' : 'text-[#D6CBB9]'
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
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#E7DFD3] text-[#1C1917] text-xs focus:outline-none focus:border-[#D95D39]"
                  />
                  <button
                    type="submit"
                    className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#D95D39] to-[#B84322] text-white font-heading font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-warm-glow"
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
