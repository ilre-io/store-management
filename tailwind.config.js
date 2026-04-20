/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#F6D048',
        dark: '#1A1A1A',
        'dark-card': '#1C1C1E',
        'dark-secondary': '#2C2C2E',
        bg: '#EBE9E0',
      },
    },
  },
  plugins: [],
}
