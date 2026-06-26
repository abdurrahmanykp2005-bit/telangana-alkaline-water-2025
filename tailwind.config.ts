import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ocean: {
          950: "#03080F",
          900: "#060F1E",
          800: "#0A1628",
          700: "#0D1F3C",
          600: "#112750",
          500: "#1A3A6B",
        },
        aqua: {
          400: "#00E5FF",
          500: "#00D4FF",
          600: "#00A3CC",
          700: "#0080A0",
        },
        teal: {
          400: "#00F0D0",
          500: "#00C8B0",
          600: "#009688",
        },
        gold: {
          300: "#E8C87A",
          400: "#C8A96E",
          500: "#A08040",
        },
      },
      fontFamily: {
        display: ["Playfair Display", "Georgia", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        accent: ["Outfit", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "ocean-gradient":
          "linear-gradient(135deg, #03080F 0%, #0A1628 40%, #0D1F3C 100%)",
        "aqua-gradient":
          "linear-gradient(135deg, #00D4FF 0%, #00A3CC 50%, #009688 100%)",
        "hero-gradient":
          "linear-gradient(180deg, rgba(3,8,15,0.3) 0%, rgba(10,22,40,0.7) 50%, rgba(3,8,15,0.95) 100%)",
        "glass-gradient":
          "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)",
        "card-gradient":
          "linear-gradient(135deg, rgba(0,212,255,0.1) 0%, rgba(0,163,204,0.05) 100%)",
      },
      boxShadow: {
        aqua: "0 0 40px rgba(0, 212, 255, 0.3)",
        "aqua-lg": "0 0 80px rgba(0, 212, 255, 0.5)",
        glass: "0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255,255,255,0.1)",
        "glass-hover": "0 16px 48px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255,255,255,0.15)",
        glow: "0 0 30px rgba(0, 212, 255, 0.4), 0 0 60px rgba(0, 163, 204, 0.2)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-delayed": "float 6s ease-in-out 2s infinite",
        pulse: "pulse 3s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
        "water-ripple": "water-ripple 4s ease-in-out infinite",
        "bubble-rise": "bubble-rise 8s ease-in infinite",
        "gradient-shift": "gradient-shift 8s ease infinite",
        "text-shimmer": "text-shimmer 3s linear infinite",
        "spin-slow": "spin 20s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        "water-ripple": {
          "0%": { transform: "scale(1)", opacity: "0.5" },
          "100%": { transform: "scale(2.5)", opacity: "0" },
        },
        "bubble-rise": {
          "0%": { transform: "translateY(100%) scale(0)", opacity: "0" },
          "10%": { opacity: "0.6" },
          "90%": { opacity: "0.3" },
          "100%": { transform: "translateY(-200%) scale(1.5)", opacity: "0" },
        },
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "text-shimmer": {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
