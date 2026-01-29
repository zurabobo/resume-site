/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  safelist: [
    'font-bpg-nino',
    'font-roboto',
    // 'font-dejavuSans'
  ],
  extend: {
    fontFamily: {
      roboto: ['Roboto', 'sans-serif'],
      'bpg-nino': ['"BPG Nino Mtavruli"', 'sans-serif'],
      firago: ['"BPG Mrgvlovani Caps"', 'sans-serif'],
      // dejavuSans: ['"DejaVu Sans"', 'sans-serif'],
    },
  },
  plugins: [],
 }
