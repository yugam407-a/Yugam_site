import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  Send,
  CheckCircle2,
  ExternalLink,
  Sparkles,
  Building2,
  Navigation,
  Car,
  Train,
} from 'lucide-react';
import { WarmReveal, TextMaskReveal } from '../components/MotionPrimitives';

export const Contact: React.FC = () => {
  const [searchParams] = useSearchParams();
  const packageParam = searchParams.get('package');

  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedService, setSelectedService] = useState('Growth Engine (Retainer - ₹75k/mo)');
  const [monthlyBudget, setMonthlyBudget] = useState('₹50,000 – ₹1,00,000 / mo');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!packageParam) return;
    const map: Record<string, string> = {
      'starter-launchpad': 'Starter Launchpad (Retainer - ₹35k/mo)',
      'growth-engine': 'Growth Engine (Retainer - ₹75k/mo)',
      'market-dominator': 'Market Dominator (Retainer - ₹1.4L/mo)',
      'standalone-web': 'Custom Web & Funnel Build (Standalone)',
      'standalone-shoot': 'Cinema Production Shoot Pack (Standalone)',
      'standalone-social': '30-Day Social Growth Sprint (Standalone)',
      'standalone-ads': 'Paid Ads Funnel Setup & Launch (Standalone)',
    };
    if (map[packageParam]) {
      setSelectedService(map[packageParam]);
    }
  }, [packageParam]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#1C1917] overflow-x-hidden">
      <section className="relative pt-16 pb-16 md:pt-24 md:pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <div
          aria-hidden="true"
          className="warm-orb warm-orb-slow absolute top-10 left-1/2 -translate-x-1/2 w-[620px] h-[280px] bg-[#D95D39]/12 blur-[120px] rounded-full pointer-events-none"
        />

        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FCEEE9] border border-[#F5CBBF] text-[#B84322] text-xs font-mono font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[#D95D39]" />
            <span>START THE CONVERSATION // NOIDA HQ</span>
          </div>

          <h1 className="font-heading font-extrabold text-4xl sm:text-6xl text-[#1C1917] tracking-tight leading-tight">
            <TextMaskReveal>Let's Engineer Your</TextMaskReveal>{' '}
            <TextMaskReveal delay={0.14}>
              <span className="font-serif-editorial italic font-semibold bg-gradient-to-r from-[#D95D39] to-[#D97706] bg-clip-text text-transparent pr-1">
                Era of Growth.
              </span>
            </TextMaskReveal>
          </h1>

          <p className="text-[#57534E] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Book a growth audit, visit our Noida Sector 62 studio, or drop a project brief below. We respond within 4 business hours.
          </p>
        </div>
      </section>

      <section className="pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-8">
            <WarmReveal>
              <div className="rounded-3xl bg-[#FFFDF9] border border-[#E7DFD3] p-6 sm:p-8 space-y-6 shadow-warm-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-mono text-[#D95D39] uppercase tracking-widest font-bold block mb-1">
                      HEADQUARTERS
                    </span>
                    <h3 className="font-heading font-bold text-xl text-[#1C1917]">
                      Yugam Innovation Studio
                    </h3>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-[#ECFCCB] border border-[#BEF264] text-[#3F6212] text-xs font-mono font-semibold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#4D7C0F]" />
                    Studio Open
                  </div>
                </div>

                <div className="space-y-4 text-xs sm:text-sm text-[#57534E]">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#D95D39] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-[#1C1917] block font-medium">Physical Address:</strong>
                      <span>Sector 62, Electronic City Hub, Noida, UP 201309, India</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-[#1C1917] block font-medium">Working Hours:</strong>
                      <span>Monday – Saturday: 10:00 AM – 7:00 PM IST</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#D95D39] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-[#1C1917] block font-medium">Email:</strong>
                      <a href="mailto:hello@yugam.in" className="hover:text-[#D95D39]">
                        hello@yugam.in
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#4D7C0F] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-[#1C1917] block font-medium">Phone / WhatsApp:</strong>
                      <a
                        href="https://wa.me/919876543210"
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-[#4D7C0F] font-semibold"
                      >
                        +91 98765 43210
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </WarmReveal>

            <WarmReveal delay={0.08}>
              <div className="rounded-3xl bg-[#FFFDF9] border border-[#E7DFD3] p-6 sm:p-8 shadow-warm-md">
                <div className="mb-6">
                  <span className="text-xs font-mono text-[#D97706] uppercase tracking-widest font-bold block mb-1">
                    DIRECT PROJECT INQUIRY
                  </span>
                  <h3 className="font-heading font-bold text-2xl text-[#1C1917]">
                    Tell Us About Your Brand
                  </h3>
                </div>

                {submitted ? (
                  <div className="p-8 rounded-2xl bg-[#ECFCCB] border border-[#BEF264] text-center space-y-4">
                    <CheckCircle2 className="w-10 h-10 text-[#4D7C0F] mx-auto" />
                    <h4 className="font-heading font-bold text-xl text-[#1C1917]">
                      Inquiry Dispatched!
                    </h4>
                    <p className="text-xs sm:text-sm text-[#3F6212]">
                      Thank you, <strong>{name}</strong>. A Yugam partner will review your brief for{' '}
                      <strong>{businessName || 'your business'}</strong> and reach out on {phone}.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your Full Name *"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#E7DFD3] text-[#1C1917] text-xs focus:outline-none focus:border-[#D95D39]"
                      />
                      <input
                        type="text"
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder="Brand / Business Name"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#E7DFD3] text-[#1C1917] text-xs focus:outline-none focus:border-[#D95D39]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email Address *"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#E7DFD3] text-[#1C1917] text-xs focus:outline-none focus:border-[#D95D39]"
                      />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Phone / WhatsApp *"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#E7DFD3] text-[#1C1917] text-xs focus:outline-none focus:border-[#D95D39]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <select
                        value={selectedService}
                        onChange={(e) => setSelectedService(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#E7DFD3] text-[#1C1917] text-xs focus:outline-none focus:border-[#D95D39]"
                      >
                        <option value="Growth Engine (Retainer - ₹75k/mo)">Growth Engine (₹75k/mo)</option>
                        <option value="Starter Launchpad (Retainer - ₹35k/mo)">Starter Launchpad (₹35k/mo)</option>
                        <option value="Market Dominator (Retainer - ₹1.4L/mo)">Market Dominator (₹1.4L/mo)</option>
                        <option value="Custom Web & Funnel Build (Standalone)">Custom Web & Funnel Build</option>
                        <option value="Cinema Production Shoot Pack (Standalone)">Cinema Shoot Pack</option>
                        <option value="30-Day Social Growth Sprint (Standalone)">30-Day Social Sprint</option>
                        <option value="Paid Ads Funnel Setup & Launch (Standalone)">Paid Ads Funnel Launch</option>
                      </select>

                      <select
                        value={monthlyBudget}
                        onChange={(e) => setMonthlyBudget(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#E7DFD3] text-[#1C1917] text-xs focus:outline-none focus:border-[#D95D39]"
                      >
                        <option value="₹35,000 – ₹50,000 / mo">₹35,000 – ₹50,000 / mo</option>
                        <option value="₹50,000 – ₹1,00,000 / mo">₹50,000 – ₹1,00,000 / mo</option>
                        <option value="₹1,00,000 – ₹2,50,000 / mo">₹1,00,000 – ₹2,50,000 / mo</option>
                        <option value="₹2,50,000+ / mo">₹2,50,000+ / mo</option>
                      </select>
                    </div>

                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Brief message or growth goals..."
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#E7DFD3] text-[#1C1917] text-xs focus:outline-none focus:border-[#D95D39]"
                    />

                    <button
                      type="submit"
                      className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-[#D95D39] to-[#B84322] text-white font-heading font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-warm-glow"
                    >
                      <span>Submit Growth Inquiry</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                )}
              </div>
            </WarmReveal>
          </div>

          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <WarmReveal delay={0.12}>
              <div className="rounded-3xl bg-[#FFFDF9] border border-[#E7DFD3] p-6 sm:p-8 shadow-warm-sm space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-mono text-[#4D7C0F] font-bold uppercase tracking-widest block mb-0.5">
                      LOCATION VIEW
                    </span>
                    <h3 className="font-heading font-bold text-xl text-[#1C1917]">
                      Noida Studio & R&D Lab
                    </h3>
                  </div>

                  <a
                    href="https://maps.google.com/?q=Sector+62+Noida+Uttar+Pradesh+India"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F3ECE1] hover:bg-[#E7DFD3] text-[#1C1917] text-xs font-heading font-semibold transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5 text-[#D95D39]" />
                    <span>Get Directions</span>
                    <ExternalLink className="w-3 h-3 text-[#78716C]" />
                  </a>
                </div>

                <div className="w-full h-[360px] sm:h-[420px] rounded-2xl overflow-hidden border border-[#E7DFD3]">
                  <iframe
                    title="Yugam HQ Location Map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14010.518063259463!2d77.35626245!3d28.6258485!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce5456ef36d9f%3A0x3b7191b128613627!2sSector%2062%2C%20Noida%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  {[
                    { icon: Train, color: '#D95D39', label: 'Metro Access:', val: '5 mins to Electronic City' },
                    { icon: Car, color: '#D97706', label: 'Parking:', val: 'Dedicated Visitor Bay' },
                    { icon: Building2, color: '#4D7C0F', label: 'Studio Bay:', val: 'Equipment Loading' },
                  ].map((b) => {
                    const Icon = b.icon;
                    return (
                      <div key={b.label} className="p-3 rounded-xl bg-[#FAF6F0] border border-[#E7DFD3] flex items-center gap-2.5">
                        <Icon className="w-4 h-4 shrink-0" style={{ color: b.color }} />
                        <div className="text-[11px] text-[#57534E]">
                          <span className="font-semibold text-[#1C1917] block">{b.label}</span>
                          {b.val}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </WarmReveal>
          </div>
        </div>
      </section>
    </div>
  );
};
