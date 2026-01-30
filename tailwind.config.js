/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      animation: {
        border: "borderAnimation 2s linear infinite",
      },
    },
  },
  plugins: [],
};
