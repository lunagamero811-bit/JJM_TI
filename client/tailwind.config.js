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
          950: '#0A1020', // Fuerte oficial (Fondo base plataforma)
          900: '#101B2E', // Superficie profunda
          850: '#16253D', // Contenedores
          800: '#25395D', // Intermedio oficial (Navy corporativo)
          700: '#3D547D', // Realce intermedio
          600: '#6A7C93', // Muted oficial (Navy slate)
          400: '#94B0CD', // Claro oficial (Azul hielo)
        },
        teal: {
          900: '#102D31', // Fuerte oficial (Petróleo oscuro)
          700: '#1B4D55',
          600: '#246771', // Intermedio oficial (Teal corporativo)
          500: '#3A838E',
          400: '#718C88', // Muted oficial (Teal mineral)
          300: '#7FAAA2', // Claro oficial (Teal luminoso)
          200: '#A8C7C1',
        },
        gold: {
          600: '#966D36', // Fuerte oficial (Dorado ocre profundo)
          500: '#AF842D',
          400: '#C89A39', // Intermedio oficial (Dorado corporativo para botones CTA)
          300: '#C7B69C', // Muted oficial (Champagne cálido)
          200: '#EAD8AE', // Claro oficial (Dorado claro luminoso)
          100: '#F5ECDA',
        },
        bone: {
          50: '#FAF8F3', // Blanco hueso principal
          100: '#F9F6F3',
          200: '#EAD8AE', // Claro oficial
          300: '#C7B69C', // Muted oficial
          400: '#6A7C93', // Slate neutro oficial para metadatos y placeholders
        },
      },
      fontFamily: {
        display: ['Sora', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'glow-gold': '0 0 25px -5px rgba(200,154,57,0.35), 0 0 10px rgba(150,109,54,0.2)',
        'glow-teal': '0 0 25px -5px rgba(36,103,113,0.35), 0 0 10px rgba(16,45,49,0.2)',
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #246771 0%, #C89A39 100%)',
        'gradient-text': 'linear-gradient(90deg, #EAD8AE 0%, #C89A39 45%, #7FAAA2 100%)',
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
