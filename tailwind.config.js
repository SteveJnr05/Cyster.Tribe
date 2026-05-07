/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        purple: {
          50: "#f9f5ff",
          100: "#f3e8ff",
          600: "#7e22ce",
          700: "#6b21a8",
          900: "#581c87",
        },
        blue: {
          50: "#eff6ff",
          600: "#2563eb",
        },
      },
      boxShadow: {
        lg: "0 10px 20px rgba(0,0,0,0.1)",
        xl: "0 20px 40px rgba(0,0,0,0.15)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
}
