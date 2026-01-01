/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F5F1E8',
        emerald: {
          deep: '#2D5016',
        },
        sage: '#9CAF88',
        gold: {
          DEFAULT: '#B8860B', // Royal Aged Gold
          aged: '#8B6508',
        },
        charcoal: '#36454F',
      },
      fontFamily: {
        meurah: ['"Playfair Display"', 'serif'],
        nilam: ['Montserrat', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

