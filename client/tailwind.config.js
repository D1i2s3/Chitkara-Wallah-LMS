/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pw: {
          primary: '#5A4BDA',
          primaryDark: '#4A3BC5',
          primaryLight: '#EEEDFD',
          gold: '#F59E0B',
          goldLight: '#FEF3C7',
          dark: '#1E293B',
          slate: '#0F172A',
          bg: '#F8FAFC'
        }
      }
    },
  },
  plugins: [],
}
