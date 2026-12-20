/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        maroon: {
          950: '#1D0307',
          900: '#2E050B',
          800: '#490913',
          700: '#650D1B',
          600: '#7B1121',
        },
        royalred: {
          DEFAULT: '#8B1426',
          600: '#A0192D',
          700: '#73101F',
        },
        gold: {
          100: '#F8ECD0',
          200: '#EED9A5',
          300: '#DEC07C',
          400: '#C6A15B',
          500: '#AE863F',
          600: '#8A672C',
          700: '#65491C',
        },
        ivory: '#FFF8EA',
        cream: '#F4EBDD',
        espresso: '#39251E',
      },
      fontFamily: {
        display: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Lato"', 'system-ui', 'sans-serif'],
        bengali: ['"Noto Serif Bengali"', 'Georgia', 'serif'],
        bengaliSans: ['"Hind Siliguri"', '"Noto Serif Bengali"', 'sans-serif'],
      },
      boxShadow: {
        royal: '0 28px 80px -20px rgba(18, 2, 6, 0.85), 0 0 0 1px rgba(198, 161, 91, 0.35)',
        card: '0 20px 55px -18px rgba(18, 2, 6, 0.72), 0 0 0 1px rgba(198, 161, 91, 0.28)',
        goldGlow: '0 0 42px rgba(198, 161, 91, 0.28)',
      },
      backgroundImage: {
        'gold-foil':
          'linear-gradient(125deg, #8A672C 0%, #DEC07C 28%, #F8ECD0 50%, #C6A15B 74%, #7A5A22 100%)',
        'maroon-velvet':
          'radial-gradient(circle at 50% 25%, #7B1121 0%, #4E0914 48%, #28040A 100%)',
      },
    },
  },
  plugins: [],
};

