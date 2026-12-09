/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        plum: {
          50: '#F5F1F6',
          100: '#E9DFEC',
          200: '#D5C4DA',
          300: '#B9A3C0',
          400: '#88718E',
          500: '#6E5875',
          600: '#5A4661',
          700: '#49364F',
          800: '#3C2D42',
          900: '#302D32',
        },
        lilac: {
          50: '#F7F3F8',
          100: '#F0E8F2',
          200: '#E9DFEC',
          300: '#DCCEDF',
        },
        rose: {
          200: '#E8D3D7',
          300: '#DCC0C6',
          400: '#C9A6AD',
          500: '#B98E96',
        },
        warm: {
          white: '#F9F6F2',
          cream: '#F3EEE6',
        },
        charcoal: '#302D32',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px rgba(73, 54, 79, 0.08)',
        lifted: '0 18px 50px rgba(73, 54, 79, 0.14)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
    },
  },
  plugins: [],
};
