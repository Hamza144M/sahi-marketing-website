import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", md: "2rem" }, screens: { "2xl": "1240px" } },
    extend: {
      colors: {
        ink: "#0D0D0D",
        carbon: "#141416",
        graphite: "#1E1E22",
        red: { DEFAULT: "#F70504", ember: "#FF3B2F", deep: "#8F0302" },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', "system-ui", "sans-serif"],
        sans: ['"Manrope Variable"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(247,5,4,0.65)",
        "glow-lg": "0 20px 80px -20px rgba(247,5,4,0.55)",
      },
      keyframes: {
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-14px)" } },
        pulseRing: { "0%": { transform: "scale(1)", opacity: "0.7" }, "100%": { transform: "scale(1.9)", opacity: "0" } },
        draw: { to: { strokeDashoffset: "0" } },
        marquee: { to: { transform: "translateX(-50%)" } },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        "pulse-ring": "pulseRing 2.2s cubic-bezier(0.2,0.6,0.4,1) infinite",
        marquee: "marquee 38s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
