/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: { 950: '#12251f', 900: '#18372d', 800: '#245342', 700: '#326c55', 600: '#478166' },
        cream: { 50: '#fbfaf6', 100: '#f4f1e8', 200: '#e9e5d9' },
      },
      fontFamily: { sans: ['DM Sans', 'sans-serif'], display: ['Manrope', 'sans-serif'] },
      boxShadow: { soft: '0 12px 40px rgba(24, 55, 45, 0.08)' },
    },
  },
  plugins: [],
};
