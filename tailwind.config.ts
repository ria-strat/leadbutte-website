import type { Config } from "tailwindcss";

/*
 * Palette drawn from Butte County itself, not a template:
 * oak (valley oak), straw (rice stubble and foothill grass in summer),
 * river (Feather River slate), clay (Table Mountain red soil), paper and ink.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}", "./content/**/*.ts"],
  theme: {
    extend: {
      colors: {
        ink: "#18211C",
        paper: "#F5F0E6",
        bone: "#EBE3D3",
        oak: { DEFAULT: "#2C4636", deep: "#1E3127", light: "#4E6B57" },
        straw: { DEFAULT: "#D9A441", deep: "#8C6212", pale: "#F2DFB4" },
        river: { DEFAULT: "#35606E", pale: "#D5E2E4" },
        clay: { DEFAULT: "#A94F34", pale: "#F0D5C9" },
        stone: "#5B625C"
      },
      fontFamily: {
        heading: ["var(--font-heading)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"]
      },
      maxWidth: { prose: "38rem", wide: "76rem" },
      letterSpacing: { label: "0.14em" },
      transitionTimingFunction: { out: "cubic-bezier(0.22, 1, 0.36, 1)" }
    }
  },
  plugins: []
};

export default config;
