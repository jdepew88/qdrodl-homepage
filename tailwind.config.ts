import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Vectr-style ice blues
        ice: {
          50: "#f4f7fb",
          100: "#e9eef6",
          200: "#dfe6f0",
          300: "#cdd8e8",
          400: "#aebfd6",
        },
        // Near-black navy ink
        ink: {
          DEFAULT: "#0e1420",
          soft: "#2a3342",
          muted: "#5c6675",
          faint: "#8b94a3",
        },
        // QDROdl lime accent (matches production site)
        accent: {
          DEFAULT: "#65a30d",
          bright: "#84cc16",
          soft: "#d9f99d",
          deep: "#3f6212",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.045em",
      },
    },
  },
  plugins: [],
};

export default config;
