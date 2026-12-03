/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        alabaster: '#FAF6F0',
        ivory: '#FFFDF9',
        sand: '#F3ECE1',
        parchment: '#E7DFD3',
        espresso: '#1C1917',
        stone: {
          warm: '#57534E',
        },
        terracotta: {
          DEFAULT: '#D95D39',
          deep: '#B84322',
          soft: '#FCEEE9',
        },
        amberwarm: {
          DEFAULT: '#D97706',
          gold: '#F59E0B',
          soft: '#FEF3C7',
        },
        olive: {
          DEFAULT: '#4D7C0F',
          soft: '#ECFCCB',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        serif: ['Fraunces', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'warm-sm': '0 4px 20px -4px rgba(28, 25, 23, 0.06)',
        'warm-md': '0 14px 36px -10px rgba(184, 67, 34, 0.12), 0 4px 16px -4px rgba(28, 25, 23, 0.05)',
        'warm-glow': '0 12px 32px -6px rgba(217, 93, 57, 0.28)',
      },
    },
  },
  plugins: [],
};
