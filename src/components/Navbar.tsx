import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { MagneticWrap, ScrollProgressBar, WARM_EASE } from './MotionPrimitives';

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
    <header className="sticky top-0 z-40 w-full warm-glass transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center space-x-2.5 group">
            <motion.div
              whileHover={{ rotate: -6, scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 320, damping: 18 }}
              className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#D95D39] via-[#E07A5F] to-[#F59E0B] p-[1.5px] shadow-sm"
            >
              <div className="w-full h-full bg-[#FFFDF9] rounded-[10px] flex items-center justify-center group-hover:bg-[#FAF6F0] transition-colors">
                <span className="font-heading font-extrabold text-base bg-gradient-to-br from-[#D95D39] to-[#D97706] bg-clip-text text-transparent">
                  Y
                </span>
              </div>
            </motion.div>
            <div className="flex flex-col">
              <span className="font-heading font-extrabold text-xl text-[#1C1917] tracking-tight flex items-center">
                YUGAM
                <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#D95D39] to-[#F59E0B] ml-1.5" />
              </span>
              <span className="text-[10px] font-mono text-[#57534E] tracking-widest uppercase -mt-0.5 font-semibold">
                PLAN CREATE GROW
              </span>
            </div>
          </Link>

          {/* Desktop Navigation with sliding layoutId pill */}
          <nav className="hidden lg:flex items-center space-x-1" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const active = pathname === link.path;
              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-colors duration-200 relative flex items-center space-x-1.5 ${
                    active ? 'text-[#B84322] font-semibold' : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="warm-nav-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#FCEEE9] border border-[#F5CBBF] -z-10 shadow-xs"
                    />
                  )}
                  <span>{link.name}</span>
                  {link.badge && (
                    <span className="px-1.5 py-0.5 text-[10px] font-mono font-bold bg-[#FEF3C7] border border-[#FCD34D] text-[#92400E] rounded">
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
                className="relative group overflow-hidden px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D95D39] to-[#B84322] hover:from-[#C2410C] hover:to-[#9A3412] text-white font-heading font-semibold text-xs tracking-wider uppercase transition-all shadow-warm-glow flex items-center space-x-1.5"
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
              className="px-3 py-1.5 rounded-lg bg-[#FCEEE9] border border-[#F5CBBF] text-[#B84322] text-xs font-semibold sm:hidden"
            >
              Growth Call
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#1C1917] hover:bg-[#F3ECE1] rounded-lg bg-[#FFFDF9] border border-[#E7DFD3]"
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
            transition={{ duration: 0.22, ease: WARM_EASE }}
            className="lg:hidden bg-[#FFFDF9]/95 border-b border-[#E7DFD3] px-6 py-6 space-y-2.5 backdrop-blur-2xl shadow-warm-md"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#B84322] bg-[#FCEEE9] border border-[#F5CBBF] font-semibold'
                      : 'text-[#57534E] hover:text-[#1C1917] hover:bg-[#F3ECE1]'
                  }`
                }
              >
                <div className="flex items-center justify-between">
                  <span>{link.name}</span>
                  {link.badge && (
                    <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-[#FEF3C7] text-[#92400E] border border-[#FCD34D] rounded">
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
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#D95D39] to-[#B84322] text-white font-heading font-bold text-xs uppercase tracking-wider text-center flex items-center justify-center space-x-2 shadow-warm-glow"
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
