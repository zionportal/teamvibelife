import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Space Grotesk"', "ui-sans-serif", "system-ui", "sans-serif"],
        display: ['"Orbitron"', "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        neon: "0 0 30px rgba(96, 165, 250, 0.22), 0 0 80px rgba(217, 70, 239, 0.18)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" }
        },
        reveal: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        pulseGlow: {
          "0%, 100%": {
            opacity: "0.92",
            filter: "drop-shadow(0 0 8px rgba(59,130,246,0.22))"
          },
          "50%": {
            opacity: "1",
            filter: "drop-shadow(0 0 18px rgba(217,70,239,0.3))"
          }
        }
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        reveal: "reveal 0.8s ease-out both",
        "pulse-glow": "pulseGlow 3.2s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
