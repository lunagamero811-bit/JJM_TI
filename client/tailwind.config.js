import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1.5rem',
        lg: '2rem',
      },
      screens: {
        '2xl': '1280px',
      },
    },
    extend: {
      colors: {
        navy: {
          950: '#011E2C',
          900: '#012634',
          850: '#013041',
          800: '#07444C',
          700: '#0A5F68',
          600: '#16305A',
        },
        teal: {
          300: '#5EEAD4',
          400: '#2DD4BF',
          500: '#12A8A0',
          600: '#0B7F86',
          700: '#0A5F68',
        },
        gold: {
          200: '#FBF0D1',
          300: '#F8D879',
          400: '#E6C068',
          500: '#D4A93C',
          600: '#B38A2A',
        },
        bone: {
          50: '#FAF8F3',
          100: '#F9F6F3',
          200: '#E9E3D5',
          300: '#CFC7B5',
          400: '#A39C8C',
        },
      },
      fontFamily: {
        display: ['Sora', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'glow-gold': '0 0 25px -5px rgba(248,216,121,0.3), 0 0 10px rgba(230,192,104,0.2)',
        'glow-teal': '0 0 25px -5px rgba(45,212,191,0.3), 0 0 10px rgba(45,212,191,0.2)',
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #2DD4BF 0%, #E6C068 100%)',
        'gradient-text': 'linear-gradient(90deg, #FBF0D1 0%, #F8D879 45%, #2DD4BF 100%)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'none' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '0.9', transform: 'scale(1.05)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
        'pulse-glow': 'pulse-glow 6s ease-in-out infinite',
      },
    },
  },
  plugins: [forms],
};
