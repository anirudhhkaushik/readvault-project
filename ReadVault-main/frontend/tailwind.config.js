// tailwind.config.js
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "var(--background-color)",
        section: {
          200: "var(--section-color)",
          900: "var(--section-color)",
        },
        nav: {
          700: "var(--nav-color)",
          900: "var(--nav-color)",
        },
        text: {
          DEFAULT: "var(--text-color)", // Dynamic text color
        },
      },
    },
  },
  plugins: [],
};
