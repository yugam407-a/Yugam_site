import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUp, Mail, Phone, MapPin, Instagram, Linkedin, Youtube, Clock } from 'lucide-react';
import { YugamLogo } from './YugamLogo';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#171B3D] border-t border-[#232859] text-[#C9D0E6] font-sans relative overflow-hidden">
      {/* Subtle Electric Blue ambient glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[280px] bg-[#5366B5]/15 blur-[130px] pointer-events-none rounded-full"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-14 border-b border-white/10">
          {/* Column 1: White Logo Plaque mirroring Slide 1 & 7 */}
          <div className="space-y-5">
            <Link
              to="/"
              className="inline-block rounded-2xl bg-white px-5 py-3 shadow-lg hover:scale-[1.02] transition-transform"
              aria-label="YUGAM Home"
            >
              <YugamLogo size="md" showTagline={true} variant="light" />
            </Link>

            <p className="text-xs sm:text-sm text-[#C9D0E6] leading-relaxed">
              <strong className="text-white">"Yugam"</strong> means an era or a new age — a chapter of opportunity, transformation, and upward growth for every business.
            </p>

            <div className="flex items-center space-x-3 pt-1">
              {[
                { href: 'https://instagram.com', icon: <Instagram className="w-4 h-4" />, label: 'Instagram' },
                { href: 'https://linkedin.com', icon: <Linkedin className="w-4 h-4" />, label: 'LinkedIn' },
                { href: 'https://youtube.com', icon: <Youtube className="w-4 h-4" />, label: 'YouTube' },
              ].map((soc) => (
                <motion.a
                  key={soc.label}
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -2, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-xl bg-white/5 border border-white/15 flex items-center justify-center text-[#C9D0E6] hover:text-white hover:border-[#7485CE] hover:bg-[#5366B5]/30 transition-colors"
                  aria-label={soc.label}
                >
                  {soc.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Column 2 */}
          <div className="space-y-4">
            <h4 className="font-heading font-semibold text-xs text-white uppercase tracking-wider">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#C9D0E6] font-medium">
              <li><Link to="/" className="hover:text-white transition-colors">Home Page</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Growth Packages & Pricing</Link></li>
              <li>
                <Link to="/ventures" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <span>Yugam Innovation Lab</span>
                  <span className="px-1.5 py-0.5 text-[9px] font-mono bg-[#5366B5] text-white rounded font-semibold">NEW</span>
                </Link>
              </li>
              <li><Link to="/reviews" className="hover:text-white transition-colors">Client Reviews & Case Studies</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">Brand Story & Process</Link></li>
              <li>
                <Link to="/careers" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <span>Careers</span>
                  <span className="px-1.5 py-0.5 text-[9px] font-mono bg-white/15 text-white border border-white/20 rounded font-semibold">Hiring</span>
                </Link>
              </li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact & Location</Link></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="space-y-4">
            <h4 className="font-heading font-semibold text-xs text-white uppercase tracking-wider">
              Core Capabilities
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#C9D0E6] font-medium">
              <li><Link to="/services" className="hover:text-white transition-colors">High-Converting Web Design</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">On-Location Cinema Shoots</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Scriptwriting & Viral Reels</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Complete Instagram Handling</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Meta (FB & IG) Ads Management</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Google Search & Performance Max</Link></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div className="space-y-4">
            <h4 className="font-heading font-semibold text-xs text-white uppercase tracking-wider">
              Office & Direct Contact
            </h4>

            <div className="space-y-3 text-xs sm:text-sm text-[#C9D0E6]">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-[#7485CE] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white block font-medium">Yugam Headquarters</strong>
                  Sector 62, Noida, Uttar Pradesh 201309, India
                </span>
              </div>

              <div className="flex items-center space-x-2.5">
                <Clock className="w-4 h-4 text-[#7485CE] shrink-0" />
                <span>Mon – Sat: 10:00 AM – 7:00 PM IST</span>
              </div>

              <div className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-[#7485CE] shrink-0" />
                <a href="mailto:hello@yugam.in" className="hover:text-white transition-colors">hello@yugam.in</a>
              </div>

              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href="tel:+919876543210" className="hover:text-white transition-colors">+91 98765 43210</a>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center space-x-2 text-xs font-semibold text-[#9BA9EA] hover:text-white transition-colors"
              >
                <span>Get Directions on Map →</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9AA2BF] font-mono">
          <div>
            © {new Date().getFullYear()} YUGAM — PLAN | CREATE | GROW. ALL RIGHTS RESERVED.
          </div>

          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1.5 text-[#C9D0E6]">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>HQ NOIDA: ACTIVE</span>
            </span>
            <span>•</span>
            <motion.button
              type="button"
              onClick={scrollToTop}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.92 }}
              className="p-2 rounded-lg bg-white/10 border border-white/15 hover:bg-[#5366B5] text-white transition-colors"
              title="Scroll to top"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
};
