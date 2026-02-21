/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#c8a97e',
          dark: '#b08d5e',
          light: '#ddc4a0',
          50: '#faf6f0',
          100: '#f0e6d4',
          200: '#e2cfa8',
          300: '#d4b882',
          400: '#c8a97e',
          500: '#b08d5e',
          600: '#967444',
          700: '#7a5d38',
          800: '#5e472c',
          900: '#423120',
        },
        secondary: {
          DEFAULT: '#1a1a2e',
          dark: '#0f0f1a',
          light: '#2d2d4a',
          50: '#e8e8ef',
          100: '#c5c5d6',
          200: '#9f9fbb',
          300: '#7979a0',
          400: '#5c5c8a',
          500: '#3f3f74',
          600: '#2d2d4a',
          700: '#1a1a2e',
          800: '#0f0f1a',
          900: '#080810',
        },
        accent: {
          DEFAULT: '#7d8c6c',
          dark: '#5f6d50',
          light: '#9baa8a',
        },
        gold: '#c8a97e',
        navy: '#1a1a2e',
        sage: '#7d8c6c',
        cream: '#f9f5ef',
        warm: {
          50: '#fdfcfa',
          100: '#f9f5ef',
          200: '#f0e6d4',
          300: '#e2cfa8',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        heading: ['Playfair Display', 'serif'],
        dm: ['DM Sans', 'sans-serif'],
        playfair: ['Playfair Display', 'serif'],
      },
      backdropBlur: {
        '3xl': '64px',
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
