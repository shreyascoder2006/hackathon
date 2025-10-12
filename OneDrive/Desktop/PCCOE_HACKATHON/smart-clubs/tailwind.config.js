/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#03110c',
        'text-primary': '#fcf9e2',
        'card-bg': '#fafae6',
        'accent-gold': '#d4b85f',
        'accent-teal': '#0ea5a4',
        'accent-coral': '#ff8066',
        'accent-violet': '#8e7aff',
        'muted-border': 'rgba(252, 249, 226, 0.1)',
        'teal-bento': {
          50: '#e6fffe',
          100: '#ccfffd',
          200: '#99fffb',
          300: '#66fff9',
          400: '#33fff7',
          500: '#0ea5a4',
          600: '#0b8483',
          700: '#086362',
          800: '#054241',
          900: '#032120',
        },
        'gold-bento': {
          50: '#faf8ed',
          100: '#f5f1db',
          200: '#ebe3b7',
          300: '#e1d593',
          400: '#d7c76f',
          500: '#d4b85f',
          600: '#aa934c',
          700: '#7f6e39',
          800: '#554a26',
          900: '#2a2513',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(0, 0, 0, 0.1)',
        'soft-lg': '0 4px 16px rgba(0, 0, 0, 0.15)',
      },
    },
  },
  plugins: [],
}
