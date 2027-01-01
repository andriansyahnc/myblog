// @ts-check
const { fontFamily } = require('tailwindcss/defaultTheme')
const green = {
  50: '#ecfdf1',
  100: '#d5f9e0',
  200: '#adf0c2',
  300: '#6fe597',
  400: '#35d46a',
  500: '#1fa84f',
  600: '#11743a',
  700: '#0e5c2f',
  800: '#0c4926',
  900: '#0a3b20',
  950: '#04210f',
}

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
        sans: fontFamily.sans,
        serif: ['Charter', 'Bitstream Charter', ...fontFamily.serif],
        claim: ['var(--font-anton)', 'Impact', 'sans-serif'],
      },
      colors: {
        primary: green,
        secondary: green,
        // The "all clear" green. Components still say cyan/blue, so one scale recolours them.
        cyan: green,
        blue: green,
        // Green-tinted neutrals: 950 is the ink and the dark page
        gray: {
          50: '#f4f9f5',
          100: '#e3ebe5',
          200: '#ccd8cf',
          300: '#b8c6bc',
          400: '#98a89d',
          500: '#6b7b70',
          600: '#4d5c52',
          700: '#28362d',
          800: '#18211b',
          900: '#121a15',
          950: '#0b1a10',
        },
        dark: {
          bg: '#0e1411',
          card: '#18211b',
          border: '#28362d',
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
              color: theme('colors.primary.600'),
              '&:hover': {
                color: `${theme('colors.primary.700')}`,
              },
              code: { color: theme('colors.primary.600') },
            },
            'h1,h2': {
              fontWeight: '700',
              letterSpacing: theme('letterSpacing.tight'),
            },
            h3: {
              fontWeight: '600',
            },
            code: {
              color: theme('colors.gray.800'),
              fontWeight: '400',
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
            code: { color: theme('colors.gray.200') },
            'p,li': {
              color: theme('colors.gray.300'),
            },
            strong: { color: theme('colors.gray.100') },
          },
        },
      }),
    },
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')],
}
