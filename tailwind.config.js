/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#ff6363",
        secondary: {
          100: "#c2e205",
          200: "#ffba08",
        },
      },
      phontFamily: {
        nunito: ["Nunito"],
      },
    },
  },
  plugins: [],
};
