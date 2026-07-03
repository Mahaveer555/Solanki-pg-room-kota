/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          light: "#1e293b", // slate-800
          DEFAULT: "#0f172a", // slate-900
          dark: "#020617", // slate-950
        },
        gold: {
          light: "#fef3c7", // amber-100
          DEFAULT: "#eab308", // yellow-500
          dark: "#ca8a04", // yellow-600
        },
      },
      fontFamily: {
        heading: ["Playfair Display", "serif"],
        body: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
}
