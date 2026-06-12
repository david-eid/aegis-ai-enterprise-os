import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        carbon: "#050608",
        graphite: "#0b1117",
        panel: "#101820",
        emerald: {
          signal: "#18f2a4",
        },
        cyan: {
          signal: "#22d3ee",
        },
      },
      boxShadow: {
        glow: "0 0 40px rgba(34, 211, 238, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
