import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUp, Mail, Phone, MapPin, Instagram, Linkedin, Youtube, Clock } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#F3ECE1] border-t border-[#E7DFD3] text-[#57534E] font-sans relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-14 border-b border-[#E0D6C6]">
          {/* Column 1 */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#D95D39] to-[#F59E0B] p-[1.5px] shadow-xs">
                <div className="w-full h-full bg-[#FFFDF9] rounded-[6px] flex items-center justify-center">
                  <span className="font-heading font-extrabold text-sm bg-gradient-to-r from-[#D95D39] to-[#D97706] bg-clip-text text-transparent">
                    Y
                  </span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-extrabold text-xl text-[#1C1917] tracking-tight flex items-center">
                  YUGAM
                  <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#D95D39] to-[#F59E0B] ml-1.5" />
                </span>
                <span className="text-[9px] font-mono text-[#57534E] tracking-widest uppercase -mt-0.5 font-semibold">
                  PLAN CREATE GROW
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
              <strong className="text-[#1C1917]">"Yugam"</strong> represents an era of exponential growth. We unite warm brand storytelling, high-speed engineering, and performance marketing while building proprietary ventures.
            </p>

            <div className="flex items-center space-x-3 pt-2">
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
                  className="w-9 h-9 rounded-xl bg-[#FFFDF9] border border-[#E7DFD3] shadow-xs flex items-center justify-center text-[#57534E] hover:text-[#D95D39] hover:border-[#D95D39]/50 transition-colors"
                  aria-label={soc.label}
                >
                  {soc.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Column 2 */}
          <div className="space-y-4">
            <h4 className="font-heading font-semibold text-xs text-[#1C1917] uppercase tracking-wider">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#57534E] font-medium">
              <li><Link to="/" className="hover:text-[#D95D39] transition-colors">Home Page</Link></li>
              <li><Link to="/services" className="hover:text-[#D95D39] transition-colors">Growth Packages & Pricing</Link></li>
              <li>
                <Link to="/ventures" className="hover:text-[#D95D39] transition-colors flex items-center gap-1.5">
                  <span>Yugam Innovation Lab</span>
                  <span className="px-1.5 py-0.5 text-[9px] font-mono bg-[#FEF3C7] text-[#92400E] border border-[#FCD34D] rounded font-semibold">NEW</span>
                </Link>
              </li>
              <li><Link to="/reviews" className="hover:text-[#D95D39] transition-colors">Client Reviews & Case Studies</Link></li>
              <li><Link to="/about" className="hover:text-[#D95D39] transition-colors">About Our Story</Link></li>
              <li>
                <Link to="/careers" className="hover:text-[#D95D39] transition-colors flex items-center gap-1.5">
                  <span>Careers</span>
                  <span className="px-1.5 py-0.5 text-[9px] font-mono bg-[#FCEEE9] text-[#B84322] border border-[#F5CBBF] rounded font-semibold">Hiring</span>
                </Link>
              </li>
              <li><Link to="/contact" className="hover:text-[#D95D39] transition-colors">Contact & Location</Link></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="space-y-4">
            <h4 className="font-heading font-semibold text-xs text-[#1C1917] uppercase tracking-wider">
              Core Capabilities
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#57534E] font-medium">
              <li><Link to="/services" className="hover:text-[#D95D39] transition-colors">High-Converting Web Design</Link></li>
              <li><Link to="/services" className="hover:text-[#D95D39] transition-colors">On-Location Cinema Shoots</Link></li>
              <li><Link to="/services" className="hover:text-[#D95D39] transition-colors">Scriptwriting & Viral Reels</Link></li>
              <li><Link to="/services" className="hover:text-[#D95D39] transition-colors">Complete Instagram Handling</Link></li>
              <li><Link to="/services" className="hover:text-[#D95D39] transition-colors">Meta (FB & IG) Ads Management</Link></li>
              <li><Link to="/services" className="hover:text-[#D95D39] transition-colors">Google Search & Performance Max</Link></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div className="space-y-4">
            <h4 className="font-heading font-semibold text-xs text-[#1C1917] uppercase tracking-wider">
              Office & Direct Contact
            </h4>

            <div className="space-y-3 text-xs sm:text-sm text-[#57534E]">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-[#D95D39] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#1C1917] block font-medium">Yugam Headquarters</strong>
                  Sector 62, Noida, Uttar Pradesh 201309, India
                </span>
              </div>

              <div className="flex items-center space-x-2.5">
                <Clock className="w-4 h-4 text-[#D97706] shrink-0" />
                <span>Mon – Sat: 10:00 AM – 7:00 PM IST</span>
              </div>

              <div className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-[#D95D39] shrink-0" />
                <a href="mailto:hello@yugam.in" className="hover:text-[#D95D39] transition-colors">hello@yugam.in</a>
              </div>

              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-[#4D7C0F] shrink-0" />
                <a href="tel:+919876543210" className="hover:text-[#D95D39] transition-colors">+91 98765 43210</a>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center space-x-2 text-xs font-semibold text-[#B84322] hover:text-[#D95D39]"
              >
                <span>Get Directions on Map →</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#78716C] font-mono">
          <div>
            © {new Date().getFullYear()} YUGAM GROWTH STUDIO. ALL RIGHTS RESERVED.
          </div>

          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1.5 text-[#57534E]">
              <span className="w-2 h-2 rounded-full bg-[#4D7C0F]" />
              <span>HQ NOIDA: ACTIVE</span>
            </span>
            <span>•</span>
            <motion.button
              onClick={scrollToTop}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.92 }}
              className="p-2 rounded-lg bg-[#FFFDF9] border border-[#E7DFD3] hover:border-[#D95D39]/50 text-[#1C1917] transition-colors shadow-xs"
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
