// @ts-check
const { fontFamily } = require('tailwindcss/defaultTheme')
const colors = require('tailwindcss/colors')

/** @type {import("tailwindcss/types").Config } */
module.exports = {
  content: [
    './node_modules/pliny/**/*.js',
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,tsx}',
    './components/**/*.{js,ts,tsx}',
    './layouts/**/*.{js,ts,tsx}',
    './data/**/*.mdx',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      lineHeight: {
        11: '2.75rem',
        12: '3rem',
        13: '3.25rem',
        14: '3.5rem',
      },
      fontFamily: {
        sans: ['var(--font-space-grotesk)', ...fontFamily.sans],
        mono: ['var(--font-plex-mono)', ...fontFamily.mono],
      },
      colors: {
        primary: colors.cyan,
        secondary: colors.blue,
        // Dark-only palette: 950 page, 900/800 the one surface, 700 divider, 600 control border
        gray: {
          50: '#f5f4f1',
          100: '#e8e6e1',
          200: '#d6d5d1',
          300: '#c3c6cc',
          400: '#a3a9b3',
          500: '#8f97a3',
          600: '#697382',
          700: '#2a303a',
          800: '#171b22',
          900: '#171b22',
          950: '#0e1116',
        },
        dark: {
          bg: '#0e1116',
          card: '#171b22',
          border: '#2a303a',
        },
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
        'gradient-secondary': 'linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)',
        'gradient-text': 'linear-gradient(135deg, #22d3ee 0%, #60a5fa 100%)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.5s ease-out forwards',
        'slide-up': 'slide-up 0.5s ease-out forwards',
      },
      typography: (/** @type {any} */ { theme }) => ({
        DEFAULT: {
          css: {
            a: {
              color: theme('colors.primary.500'),
              '&:hover': {
                color: `${theme('colors.primary.600')}`,
              },
              code: { color: theme('colors.primary.400') },
            },
            'h1,h2': {
              fontWeight: '700',
              letterSpacing: theme('letterSpacing.tight'),
            },
            h3: {
              fontWeight: '600',
            },
            code: {
              color: theme('colors.gray.200'),
            },
          },
        },
        invert: {
          css: {
            a: {
              color: theme('colors.cyan.400'),
              '&:hover': { color: theme('colors.cyan.300') },
              code: { color: theme('colors.cyan.400') },
            },
            'h1,h2,h3,h4,h5,h6': {
              color: theme('colors.gray.50'),
              fontWeight: '700',
            },
            p: {
              color: theme('colors.gray.300'),
            },
          },
        },
      }),
    },
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')],
}
