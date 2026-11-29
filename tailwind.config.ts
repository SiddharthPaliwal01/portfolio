import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        matrix: {
          DEFAULT: "#00ff41", // phosphor green: accents, headings, cursor
          bright: "#c8ffd8", // near-white green: primary text that must pop
          soft: "#93e6aa", // body text, softer on the eyes than pure green
          dim: "#45a865", // labels and metadata (≈6.5:1 on black)
        },
        lofi: {
          cream: "#f6eedd", // page
          paper: "#fffaf1", // cards
          ink: "#2a2140", // text, outlines, hard shadows
          soft: "#5d5272", // secondary text (≈6:1 on cream)
          peach: "#ffb48f",
          coral: "#ff7a5c",
          lav: "#b9a3ee",
          teal: "#6fcab6",
          mustard: "#f7c548",
          sky: "#9fd3f2",
          rose: "#f7a8c4",
        },
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
        lofi: ['"DM Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Fraunces", "Georgia", "serif"],
        hand: ["Caveat", "cursive"],
        tape: ['"DM Mono"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 0 14px rgba(0, 255, 65, 0.45)",
        chunky: "4px 4px 0 0 #2a2140",
        "chunky-lg": "8px 8px 0 0 #2a2140",
      },
    },
  },
  plugins: [],
} satisfies Config;
