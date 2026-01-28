/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        background: "#FAF7F2", // Warm beige
        foreground: "#2D2A26", // Dark charcoal/brown for text
        primary: {
          DEFAULT: "#4A5D4F", // Sage green
          foreground: "#FFFFFF",
        },
        secondary: {
          DEFAULT: "#D4B483", // Muted gold
          foreground: "#2D2A26",
        },
        accent: {
          DEFAULT: "#E6C9C9", // Dusty pink
          foreground: "#2D2A26",
        },
        muted: {
          DEFAULT: "#E5E0D8",
          foreground: "#78716C",
        },
      },
      fontFamily: {
        sans: ["Montserrat", "sans-serif"],
        serif: ["Playfair Display", "serif"],
      },
    },
  },
  plugins: [],
};
