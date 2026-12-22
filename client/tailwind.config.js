/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1.25rem', md: '3rem', lg: '4rem' },
      screens: { xl: '1200px', '2xl': '1200px' },
    },
    extend: {
      fontSize: {
        xs: ['clamp(0.75rem, 0.72rem + 0.14vw, 0.8125rem)', { lineHeight: '1.4' }],
        sm: ['clamp(0.8125rem, 0.78rem + 0.16vw, 0.875rem)', { lineHeight: '1.45' }],
        base: ['clamp(0.9375rem, 0.9rem + 0.2vw, 1rem)', { lineHeight: '1.5' }],
        lg: ['clamp(1rem, 0.95rem + 0.25vw, 1.125rem)', { lineHeight: '1.5' }],
        xl: ['clamp(1.0625rem, 1rem + 0.3125vw, 1.25rem)', { lineHeight: '1.45' }],
        '2xl': ['clamp(1.25rem, 1.1rem + 0.75vw, 1.5rem)', { lineHeight: '1.3' }],
        '3xl': ['clamp(1.5rem, 1.25rem + 1.25vw, 1.875rem)', { lineHeight: '1.2' }],
        '4xl': ['clamp(1.75rem, 1.4rem + 1.75vw, 2.25rem)', { lineHeight: '1.12' }],
        '5xl': ['clamp(2rem, 1.5rem + 2.5vw, 3rem)', { lineHeight: '1.08' }],
        '6xl': ['clamp(2.5rem, 2rem + 2.5vw, 3.75rem)', { lineHeight: '1.05' }],
        display: ['clamp(2.1rem, 1.5rem + 3vw, 3.75rem)', { lineHeight: '1.08' }],
        section: ['clamp(1.75rem, 1.25rem + 2.5vw, 2.75rem)', { lineHeight: '1.15' }],
      },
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
