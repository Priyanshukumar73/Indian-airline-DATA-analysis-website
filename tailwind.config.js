/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0A2342",
          950: "#061530",
          900: "#0A2342",
          800: "#0F2E56",
          700: "#153B6E",
        },
        sky: {
          DEFAULT: "#3FA9F5",
          400: "#63BAF7",
          500: "#3FA9F5",
          600: "#2389D6",
        },
        gold: {
          DEFAULT: "#D4AF37",
          400: "#E4C868",
          500: "#D4AF37",
        },
        mist: "#F4F7FA",
        cloud: "#E7ECF2",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        "radar-grid":
          "linear-gradient(rgba(63,169,245,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(63,169,245,0.08) 1px, transparent 1px)",
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(10, 35, 66, 0.25)",
        gold: "0 0 0 1px rgba(212,175,55,0.35), 0 8px 24px rgba(212,175,55,0.12)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        driftSlow: {
          "0%": { transform: "translateX(-10%)" },
          "100%": { transform: "translateX(110%)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        driftSlow: "driftSlow 60s linear infinite",
      },
    },
  },
  plugins: [],
};
