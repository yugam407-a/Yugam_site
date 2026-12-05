/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#171B3D',
          deep: '#0F122B',
          soft: '#232859',
        },
        electric: {
          DEFAULT: '#5366B5',
          deep: '#3F509E',
          light: '#7485CE',
          tint: '#ECEFF9',
        },
        softgrey: '#F2F3F7',
        slateink: '#4E546C',
        brandborder: '#DFE3F0',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'brand-sm': '0 4px 20px -4px rgba(23, 27, 61, 0.06)',
        'brand-md': '0 16px 40px -12px rgba(23, 27, 61, 0.12), 0 4px 16px -4px rgba(83, 102, 181, 0.08)',
        'electric-glow': '0 12px 30px -6px rgba(83, 102, 181, 0.38)',
      },
    },
  },
  plugins: [],
};
