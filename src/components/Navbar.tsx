import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { MagneticWrap, ScrollProgressBar, BRAND_EASE } from './MotionPrimitives';
import { YugamLogo } from './YugamLogo';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Ventures', path: '/ventures', badge: 'Lab' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'About', path: '/about' },
    { name: 'Careers', path: '/careers' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full brand-glass transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Official Brand Logo */}
          <Link to="/" className="flex items-center group" aria-label="YUGAM Home">
            <motion.div
              whileHover={{ scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 320, damping: 20 }}
            >
              <YugamLogo size="md" showTagline={true} variant="light" />
            </motion.div>
          </Link>

          {/* Desktop Navigation with sliding layoutId pill */}
          <nav className="hidden lg:flex items-center space-x-1" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const active = pathname === link.path;
              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-colors duration-200 relative flex items-center space-x-1.5 ${active ? 'text-[#171B3D] font-semibold' : 'text-[#4E546C] hover:text-[#171B3D]'
                    }`}
                >
                  {active && (
                    <motion.span
                      layoutId="brand-nav-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#ECEFF9] border border-[#D4DBF2] -z-10 shadow-xs"
                    />
                  )}
                  <span>{link.name}</span>
                  {link.badge && (
                    <span className="px-1.5 py-0.5 text-[10px] font-mono font-bold bg-[#5366B5] text-white rounded">
                      {link.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Right Action Button */}
          <div className="hidden sm:flex items-center space-x-4">
            <MagneticWrap>
              <Link
                to="/contact"
                className="relative group overflow-hidden px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#5366B5] to-[#171B3D] hover:from-[#3F509E] hover:to-[#0F122B] text-white font-heading font-semibold text-xs tracking-wider uppercase transition-all shadow-electric-glow flex items-center space-x-1.5"
              >
                <span>Book a Growth Call</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </MagneticWrap>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="lg:hidden flex items-center space-x-2">
            <Link
              to="/contact"
              className="px-3 py-1.5 rounded-lg bg-[#ECEFF9] border border-[#D4DBF2] text-[#171B3D] text-xs font-semibold sm:hidden"
            >
              Growth Call
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#171B3D] hover:bg-[#ECEFF9] rounded-lg bg-white border border-[#DFE3F0]"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <ScrollProgressBar />

          {/* Animated Mobile Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: BRAND_EASE }}
                className="lg:hidden bg-white/95 border-b border-[#DFE3F0] px-6 py-6 space-y-2.5 backdrop-blur-2xl shadow-brand-md"
              >
                {navLinks.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${isActive
                        ? 'text-[#171B3D] bg-[#ECEFF9] border border-[#D4DBF2] font-semibold'
                        : 'text-[#4E546C] hover:text-[#171B3D] hover:bg-[#F2F3F7]'
                      }`
                    }
                  >
                    <div className="flex items-center justify-between">
                      <span>{link.name}</span>
                      {link.badge && (
                        <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-[#5366B5] text-white rounded">
                          {link.badge}
                        </span>
                      )}
                    </div>
                  </NavLink>
                ))}

                <div className="pt-2">
                  <Link
                    to="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#5366B5] to-[#171B3D] text-white font-heading font-bold text-xs uppercase tracking-wider text-center flex items-center justify-center space-x-2 shadow-electric-glow"
                  >
                    <span>Book a Growth Call</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>
      );
};
