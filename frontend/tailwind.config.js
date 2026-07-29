/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#a855f7', // Secondary #A855F7
          600: '#7c3aed', // Primary #7C3AED
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#4c1d95',
          accent: '#ec4899',
          success: '#22c55e',
          warning: '#f59e0b',
          danger: '#ef4444',
          info: '#3b82f6'
        },
        dark: {
          bg: '#09090b',       // #09090B
          card: '#18181b',     // #18181B
          border: 'rgba(255, 255, 255, 0.08)',
          input: '#27272a'
        }
      },
      borderRadius: {
        '20': '20px',
        '24': '24px',
        '30': '30px'
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.45)',
        'glass-glow': '0 8px 32px 0 rgba(124, 58, 237, 0.15)',
        'glow': '0 0 25px -5px rgba(124, 58, 237, 0.5)',
        'glow-secondary': '0 0 25px -5px rgba(168, 85, 247, 0.5)',
        'glow-success': '0 0 25px -5px rgba(34, 197, 94, 0.5)'
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' }
        }
      }
    },
  },
  plugins: [],
}
