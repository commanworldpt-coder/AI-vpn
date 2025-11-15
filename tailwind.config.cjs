module.exports = {
  content: [
    "./src/pages/**/*.{html,js,jsx}",
    "./src/utils/**/*.{js,jsx}",
    "./src/styles/**/*.{css,js}"
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#6c5ce7",
          dark: "#4834d4",
          light: "#a29bfe"
        }
      },
      boxShadow: {
        card: "0 10px 30px rgba(0,0,0,0.25)"
      }
    }
  },
  plugins: [require("@tailwindcss/forms")]
};
