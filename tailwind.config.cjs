/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Noto Sans JP:Regular", "sans-serif"],
        mono: ["IBM Plex Mono:Medium", "Noto Sans JP:Medium", "monospace"],
        code: ["IBM Plex Mono:Regular", "Noto Sans JP:Regular", "monospace"],
        brand: ["Inter:Bold", "sans-serif"],
      },
      colors: {
        ink: "#211a36",
        muted: "#5d5573",
        purple: "#6339ae",
        line: "#e0daf0",
        lavender: "#ebe3fe",
        soft: "#efedf8",
        paper: "#f8f7fe",
        tip: "#f4efff",
      },
      backgroundImage: {
        workspace: "linear-gradient(113.552deg, #e9dfff 0%, #faf7ff 48%, #e2efff 100%)",
      },
      animation: {
        menu: "menu-open 280ms cubic-bezier(.22, 1, .36, 1) both",
        flip: "card-flip 330ms both",
      },
      keyframes: {
        "menu-open": {
          from: { opacity: "0", "clip-path": "inset(0 85% 85% 0 round 12px)" },
          to: { opacity: "1", "clip-path": "inset(0 -30px -30px 0 round 12px)" },
        },
        "card-flip": {
          "0%": { transform: "scaleX(1)", "animation-timing-function": "ease-in" },
          "42.42%": { transform: "scaleX(.008)", "animation-timing-function": "ease-out" },
          "100%": { transform: "scaleX(1)" },
        },
      },
    },
  },
  plugins: [],
}
