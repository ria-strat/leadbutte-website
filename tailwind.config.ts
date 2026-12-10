import type { Config } from "tailwindcss";

/*
 * Palette taken from the LEADButte logo: navy, sky and gold,
 * set on warm paper with a navy-black ink.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}", "./content/**/*.ts"],
  theme: {
    extend: {
      colors: {
        ink: "#121A2E",
        paper: "#F6F2EA",
        bone: "#ECE5D8",
        navy: { DEFAULT: "#223F8A", deep: "#15275A", light: "#3F5FA8" },
        sky: { DEFAULT: "#5993D4", pale: "#DCE8F6" },
        gold: { DEFAULT: "#F7B634", deep: "#8A5A00", pale: "#FCEBC4" },
        stone: "#5A6170"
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
