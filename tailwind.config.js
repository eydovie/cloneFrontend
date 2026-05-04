/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cb-blue': '#0052FF',
        'cb-dark': '#0A0B0D',
        'cb-gray': '#1E2025',
        'cb-light': '#F5F5F5',
      },
      fontFamily: {
        'display': ['"Syne"', 'sans-serif'],
        'body': ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
