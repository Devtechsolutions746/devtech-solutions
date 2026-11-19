/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1.25rem', lg: '2rem' },
      screens: { '2xl': '1280px' },
    },
    extend: {
      colors: {
        // Sampled directly from the DevTech Solutions logo artwork.
        brand: {
          50: '#ECF9FB',
          100: '#CFF0F4',
          200: '#A1E0E8',
          300: '#66C9D6',
          400: '#30ADC0',
          500: '#1690AA',
          600: '#12788F',
          700: '#136175',
          800: '#14505F',
          900: '#143F4C',
          950: '#0A2630',
        },
        ink: {
          50: '#F6F8FB',
          100: '#ECF0F6',
          200: '#D6DEE9',
          300: '#B2C0D2',
          400: '#8597AF',
          500: '#657792',
          600: '#4F5F78',
          700: '#414D61',
          800: '#2B3545',
          900: '#121826',
          950: '#080C14',
        },
        accent: {
          teal: '#1BA3B0',
          blue: '#107AA2',
          green: '#198C64',
          leaf: '#49AB4F',
          lime: '#A5DD43',
          citron: '#DAF151',
          amber: '#F9BE45',
          orange: '#DF6030',
          rose: '#D7432D',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Sora', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(22,144,170,.2), 0 18px 50px -20px rgba(22,144,170,.5)',
        card: '0 1px 2px rgba(8,12,20,.04), 0 12px 32px -12px rgba(8,12,20,.18)',
        lift: '0 24px 60px -24px rgba(8,12,20,.35)',
      },
      backgroundImage: {
        'brand-gradient':
          'linear-gradient(120deg,#1690AA 0%,#198C64 40%,#49AB4F 62%,#A5DD43 82%,#DAF151 100%)',
        'brand-warm': 'linear-gradient(120deg,#F9BE45 0%,#DF6030 55%,#D7432D 100%)',
        'brand-soft':
          'linear-gradient(120deg,rgba(22,144,170,.18),rgba(25,140,100,.14),rgba(218,241,81,.16))',
        grid: 'linear-gradient(to right,rgba(148,163,184,.14) 1px,transparent 1px),linear-gradient(to bottom,rgba(148,163,184,.14) 1px,transparent 1px)',
      },
      backgroundSize: { grid: '44px 44px' },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(.85)', opacity: '.7' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        marquee: 'marquee 32s linear infinite',
        shimmer: 'shimmer 1.6s infinite',
        'pulse-ring': 'pulse-ring 2.4s ease-out infinite',
      },
    },
  },
  plugins: [],
};
