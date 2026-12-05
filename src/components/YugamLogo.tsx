import React from 'react';
import { motion } from 'framer-motion';

interface YugamLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'hero';
  showTagline?: boolean;
  variant?: 'light' | 'dark';
  highlightPart?: 'none' | 'U' | 'A' | 'wordmark';
  className?: string;
}

export const YugamLogo: React.FC<YugamLogoProps> = ({
  size = 'md',
  showTagline = true,
  variant = 'light',
  highlightPart = 'none',
  className = '',
}) => {
  const navy = variant === 'light' ? '#171B3D' : '#FFFFFF';
  const blue = variant === 'light' ? '#5366B5' : '#7E8EE0';
  const apexFill = variant === 'light' ? '#171B3D' : '#0F122B';
  const taglineColor = variant === 'light' ? '#4E546C' : '#C9D0E6';

  const dimensions = {
    sm: { width: 112, height: showTagline ? 38 : 26 },
    md: { width: 138, height: showTagline ? 46 : 32 },
    lg: { width: 220, height: showTagline ? 74 : 52 },
    hero: { width: 320, height: showTagline ? 106 : 74 },
  }[size];

  const dimOthers = highlightPart === 'U' || highlightPart === 'A';

  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      <svg
        width={dimensions.width}
        height={dimensions.height}
        viewBox={showTagline ? '0 0 320 104' : '0 0 320 74'}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="YUGAM — Plan Create Grow"
      >
        {/* Y */}
        <motion.path
          d="M12 10H27.5L40 35.5L52.5 10H67.5L46.5 47.5V66H33.5V47.5L12 10Z"
          fill={navy}
          animate={{ opacity: dimOthers ? 0.32 : 1 }}
          transition={{ duration: 0.25 }}
        />

        {/* U (YOU / YOUR BUSINESS — Electric Blue) */}
        <motion.path
          d="M74 10H87V43.5C87 51.8 92 56.5 99.5 56.5C107 56.5 112 51.8 112 43.5V10H125V44C125 58.8 114.8 67.5 99.5 67.5C84.2 67.5 74 58.8 74 44V10Z"
          fill={blue}
          animate={{
            y: highlightPart === 'U' ? -4 : 0,
            scale: highlightPart === 'U' ? 1.06 : 1,
            opacity: highlightPart === 'A' ? 0.35 : 1,
          }}
          style={{ transformOrigin: '100px 38px' }}
          transition={{ type: 'spring', stiffness: 320, damping: 20 }}
        />

        {/* G */}
        <motion.path
          d="M162.5 9C174.5 9 183.2 14.5 186.8 24L174.6 29C172.4 23.4 168 20.6 162.4 20.6C153 20.6 146.8 27.6 146.8 38.2C146.8 49.1 153 56 162.8 56C170.3 56 175.4 52.1 176.6 45.8H161.5V35.2H189V42.5C189 58 178.4 67.6 162.6 67.6C145.3 67.6 133.5 55.6 133.5 38.2C133.5 20.8 145.4 9 162.5 9Z"
          fill={navy}
          animate={{ opacity: dimOthers ? 0.32 : 1 }}
          transition={{ duration: 0.25 }}
        />

        {/* A (ADVANCE / UPWARD GROWTH — Geometric Electric Blue Chevron + Navy Inner Peak) */}
        <motion.g
          animate={{
            y: highlightPart === 'A' ? -5 : 0,
            scale: highlightPart === 'A' ? 1.07 : 1,
            opacity: highlightPart === 'U' ? 0.35 : 1,
          }}
          style={{ transformOrigin: '220px 38px' }}
          transition={{ type: 'spring', stiffness: 320, damping: 20 }}
        >
          {/* Outer Blue Chevron */}
          <path d="M220 9L249 66H234.6L220 35.8L205.4 66H191L220 9Z" fill={blue} />
          {/* Inner Midnight Navy Rising Apex Peak */}
          <path d="M220 45L230 66H210L220 45Z" fill={apexFill} />
        </motion.g>

        {/* M */}
        <motion.path
          d="M256 10H271.5L284.5 41.5L297.5 10H313V66H300.5V31.5L288.5 60H280.5L268.5 31.5V66H256V10Z"
          fill={navy}
          animate={{ opacity: dimOthers ? 0.32 : 1 }}
          transition={{ duration: 0.25 }}
        />

        {/* Tagline: PLAN | CREATE | GROW */}
        {showTagline && (
          <text
            x="160"
            y="92"
            textAnchor="middle"
            fill={taglineColor}
            fontFamily="'Plus Jakarta Sans', 'Inter', sans-serif"
            fontSize="13.5"
            fontWeight="600"
            letterSpacing="3.4"
          >
            PLAN  |  CREATE  |  GROW
          </text>
        )}
      </svg>
    </div>
  );
};
