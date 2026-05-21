import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        // System mono — no extra font request. SF Mono / Cascadia / Menlo are everywhere.
        mono: ["ui-monospace", "SFMono-Regular", "Cascadia Mono", "Menlo", "monospace"],
      },
      colors: {
        ink: {
          950: "#04040a",
          900: "#07070d",
          800: "#0b0b14",
          700: "#11111c",
          600: "#161623",
          500: "#1d1d2c",
          400: "#272739",
          300: "#3a3a52",
        },
        // Brand red — extracted from --tb-color-second: #dd2831
        brand: {
          50: "#ffe5e7",
          100: "#ffb8bc",
          200: "#ff8a91",
          300: "#ff5c66",
          400: "#f2333f",
          500: "#dd2831", // signature red
          600: "#b81d25",
          700: "#8c151b",
          800: "#660f14",
          900: "#40080b",
        },
        // Brand blue — deep, electric, complementary to the red
        bolt: {
          50: "#e3edff",
          100: "#b3ccff",
          200: "#80a8ff",
          300: "#4d83ff",
          400: "#2563eb",
          500: "#1d4ed8",
          600: "#1e40af",
          700: "#1e3a8a",
          800: "#172554",
          900: "#0b1230",
        },
      },
      animation: {
        "scan-line": "scan-line 4s linear infinite",
        marquee: "marquee 40s linear infinite",
        "marquee-reverse": "marquee 40s linear infinite reverse",
        "pulse-soft": "pulse-soft 3.2s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
        shimmer: "shimmer 2.5s linear infinite",
        float: "float 7s ease-in-out infinite",
        "float-slow": "float 11s ease-in-out infinite",
        "gradient-pan": "gradient-pan 12s ease infinite",
      },
      keyframes: {
        "scan-line": {
          "0%": { transform: "translateY(-100%)", opacity: "0" },
          "10%": { opacity: "0.6" },
          "90%": { opacity: "0.6" },
          "100%": { transform: "translateY(2000%)", opacity: "0" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "gradient-pan": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      boxShadow: {
        glow: "0 0 60px -20px rgba(221,40,49,0.6)",
        "glow-blue": "0 0 80px -20px rgba(37,99,235,0.6)",
        "inset-glow": "inset 0 1px 0 0 rgba(255,255,255,0.06)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
