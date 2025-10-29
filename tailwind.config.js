/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0D7DFF',
        'primary-hover': '#0B6FE5',
      },
    },
  },
  plugins: [],
}
