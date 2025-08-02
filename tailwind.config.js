/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkbg: "#0e0e1b",
        pokeyellow: "#FFCB05",
        pokeblue: "#3B4CCA",
      },
    },
  },
  plugins: [],
}
