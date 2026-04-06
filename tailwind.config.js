/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "va-blue": "#003F72",
        "va-link": "#0071BB",
        "va-red": "#B51D09",
        "va-dark": "#1B1B1B",
        "va-secondary": "#5C5C5C",
        "va-light": "#F1F1F1",
        "va-border": "#D6D7D9",
        "va-green": "#2E8540",
        "va-tab-inactive": "#71767A",
      },
      fontFamily: {
        sans: ['"Source Sans Pro"', "-apple-system", "BlinkMacSystemFont", "sans-serif"],
      },
    },
  },
  plugins: [],
}
