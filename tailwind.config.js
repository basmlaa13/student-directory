/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FAF6EF",
        ink: "#1F2A44",
        mustard: "#D89B2C",
        sage: "#6B8F71",
        terracotta: "#C4623B",
        card: "#FFFFFF",
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Inter'", "sans-serif"],
      },
    },
  },
  plugins: [],
}
