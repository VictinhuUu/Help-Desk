/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          50:  "#eef4ff",
          100: "#dbe6ff",
          200: "#b8ccff",
          300: "#8ba9ff",
          400: "#5c82ff",
          500: "#3a5cff",
          600: "#2a41e6",
          700: "#2233b3",
          800: "#1e2c8c",
          900: "#1c2870",
        },
      },
      boxShadow: {
        soft: "0 4px 20px -8px rgba(0,0,0,0.15)",
      },
    },
  },
  plugins: [],
};
