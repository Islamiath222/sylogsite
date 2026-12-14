/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#062745', 900: '#041b31', 800: '#062745', 700: '#0a3560', 600: '#0f4678' },
        eng: { DEFAULT: '#087DB8', dark: '#066a9d' },
        innov: { DEFAULT: '#13B6EB', soft: '#e6f6fd' },
        corp: { DEFAULT: '#666666', light: '#f3f6f9', line: '#dde4ea' },
      },
      fontFamily: {
        display: ['Manrope', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: { site: '80rem' },
      boxShadow: {
        lift: '0 18px 40px -18px rgba(6,39,69,.35)',
      },
      keyframes: {
        dash: { to: { strokeDashoffset: '-24' } },
      },
      animation: { dash: 'dash 1.6s linear infinite' },
    },
  },
  plugins: [],
};
