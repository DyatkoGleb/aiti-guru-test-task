/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        cairo: ['Cairo', 'sans-serif'],
        mono: ['Roboto Mono', 'monospace'],
      },
      colors: {
        primary: '#242edb',
        'gray-border': '#e2e2e2',
        'gray-label': '#b2b3b9',
      },
    },
  },
  plugins: [],
};
