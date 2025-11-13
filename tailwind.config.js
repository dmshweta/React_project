export default {
  darkMode: "class", // 👈 important for dark mode toggle
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#5044E5", // your theme color
      },
    },
  },
  plugins: [],
};