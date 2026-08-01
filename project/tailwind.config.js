/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef5fc',
          100: '#d4e6f7',
          200: '#a9ccf0',
          300: '#7eb3e8',
          400: '#4d92d8',
          500: '#1a6fbd',
          600: '#0B4D91', // Deep Electric Blue
          700: '#093e74',
          800: '#072f57',
          900: '#05203a',
          950: '#03121f',
        },
        secondary: {
          50: '#e8f6f0',
          100: '#c2e9d6',
          200: '#9bd9bd',
          300: '#6fc99e',
          400: '#3fb07f',
          500: '#1f9d6e',
          600: '#0E8B62', // Emerald Green
          700: '#0b704f',
          800: '#08563b',
          900: '#053b28',
          950: '#021f15',
        },
        accent: {
          50: '#fbf6e8',
          100: '#f5e9c4',
          200: '#ecd388',
          300: '#e3bd4d',
          400: '#d9b234',
          500: '#D4AF37', // Champagne Gold
          600: '#b08f24',
          700: '#8c701c',
          800: '#68521a',
          900: '#463717',
          950: '#2a2010',
        },
        cream: '#FAFAF8', // Warm White
        ink: '#111111', // Rich Black
        slate2: '#666666', // Slate Gray
      },
      fontFamily: {
        display: ['"Sora"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
        '4xl': '2.25rem',
      },
      boxShadow: {
        'premium': '0 10px 40px -12px rgba(11, 77, 145, 0.18)',
        'premium-lg': '0 25px 60px -15px rgba(11, 77, 145, 0.25)',
        'glow-blue': '0 0 30px rgba(11, 77, 145, 0.45)',
        'glow-gold': '0 0 30px rgba(212, 175, 55, 0.5)',
        'glow-green': '0 0 30px rgba(14, 139, 98, 0.45)',
        'glass': '0 8px 32px rgba(17, 17, 17, 0.08)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-18px) rotate(2deg)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.9', transform: 'scale(1.05)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        'electric-pulse': {
          '0%': { strokeDashoffset: '1000', opacity: '0' },
          '30%': { opacity: '1' },
          '100%': { strokeDashoffset: '0', opacity: '1' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'marquee': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'ripple': {
          '0%': { transform: 'scale(0)', opacity: '0.6' },
          '100%': { transform: 'scale(4)', opacity: '0' },
        },
        'bolt-flash': {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.8s ease-out forwards',
        'fade-up': 'fade-up 0.8s ease-out forwards',
        'scale-in': 'scale-in 0.6s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 8s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'electric-pulse': 'electric-pulse 2s ease-out forwards',
        'gradient-shift': 'gradient-shift 8s ease infinite',
        'spin-slow': 'spin-slow 20s linear infinite',
        'marquee': 'marquee 30s linear infinite',
        'ripple': 'ripple 0.6s ease-out',
        'bolt-flash': 'bolt-flash 1.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
