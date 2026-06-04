/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Boogaloo'", "cursive"],
        body: ["'Nunito'", "sans-serif"],
      },
      colors: {
        board: {
          light: "#FFF8E7",
          dark: "#F4D03F",
          border: "#C9A227",
        },
        snake: {
          head: "#E74C3C",
          tail: "#C0392B",
          body: "#E74C3C",
        },
        ladder: {
          top: "#27AE60",
          bottom: "#1E8449",
        },
        p1: "#6C5CE7",
        p2: "#E17055",
      },
      keyframes: {
        diceSpin: {
          "0%": { transform: "rotateX(0deg) rotateY(0deg) scale(1)" },
          "25%": { transform: "rotateX(180deg) rotateY(90deg) scale(1.2)" },
          "50%": { transform: "rotateX(360deg) rotateY(180deg) scale(1)" },
          "75%": { transform: "rotateX(270deg) rotateY(270deg) scale(1.2)" },
          "100%": { transform: "rotateX(360deg) rotateY(360deg) scale(1)" },
        },
        tokenBounce: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        fadeIn: {
          "0%": { opacity: "0", transform: "scale(0.8)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        pulse2: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(108, 92, 231, 0.4)" },
          "50%": { boxShadow: "0 0 0 12px rgba(108, 92, 231, 0)" },
        },
      },
      animation: {
        diceSpin: "diceSpin 0.6s ease-in-out",
        tokenBounce: "tokenBounce 0.8s ease-in-out infinite",
        fadeIn: "fadeIn 0.4s ease-out",
        slideUp: "slideUp 0.5s ease-out",
        shimmer: "shimmer 2s linear infinite",
        pulse2: "pulse2 1.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
