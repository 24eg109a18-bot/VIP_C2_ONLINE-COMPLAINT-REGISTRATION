/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0F1B33",
          light: "#1B2A4A",
          soft: "#3A4A6B",
        },
        paper: {
          DEFAULT: "#EFF2F6",
          card: "#F8F9FB",
          line: "#D9DEE7",
        },
        stamp: {
          red: "#B23A2E",
          amber: "#B8863A",
          green: "#2F6B4F",
          slate: "#5C6B84",
        },
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
      backgroundImage: {
        ledger:
          "repeating-linear-gradient(to bottom, transparent, transparent 27px, #D9DEE7 28px)",
      },
      boxShadow: {
        folder: "0 1px 0 rgba(15,27,51,0.06), 0 8px 20px -12px rgba(15,27,51,0.25)",
      },
    },
  },
  plugins: [],
};
