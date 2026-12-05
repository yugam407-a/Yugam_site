import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export const WhatsAppFloat: React.FC = () => {
  const whatsappUrl =
    "https://wa.me/919876543210?text=Hi%20Yugam%20team,%20I'm%20interested%20in%20scaling%20my%20business.";

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.7, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.9, type: 'spring', stiffness: 260, damping: 20 }}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 group flex items-center"
      aria-label="Chat on WhatsApp"
    >
      <div className="relative flex items-center">
        <span className="hidden sm:inline-block mr-3 px-3.5 py-1.5 rounded-full bg-white border border-[#DFE3F0] text-xs font-semibold text-[#171B3D] shadow-brand-sm opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 pointer-events-none whitespace-nowrap">
          Quick Connect on WhatsApp
        </span>

        <motion.div
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#1fb858] text-white flex items-center justify-center shadow-lg shadow-[#25D366]/30 transition-colors"
        >
          <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 fill-current" />
          <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-[#5366B5] border-2 border-white rounded-full" />
        </motion.div>
      </div>
    </motion.a>
  );
};
