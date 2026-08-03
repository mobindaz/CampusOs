import type { Config } from 'tailwindcss';

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#6366F1',
          secondary: '#06B6D4'
        },
        surface: {
          800: '#1E293B',
          850: '#172033',
          900: '#0F172A',
          925: '#0A1020',
          950: '#060C1A'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      animation: {
        'spin-slow': 'spin 3s linear infinite',
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '.5' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      },
      boxShadow: {
        glow: '0 0 40px rgba(99,102,241,0.15)',
        card: '0 4px 24px rgba(0,0,0,0.4)',
        modal: '0 24px 80px rgba(0,0,0,0.6)'
      }
    },
  },
  plugins: [],
};

export default config;
