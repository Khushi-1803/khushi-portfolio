import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        carbon: "#0C0C0C",
        bone: "#D7E2EA",
        frost: "#BBCCD7",
        graphite: "#646973",
        volt: "#D8FF60",
        ember: "#FF7A4D",
        aqua: "#6CF2FF",
      },
      fontFamily: {
        kanit: ["var(--font-kanit)", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 50px rgba(216, 255, 96, 0.16)",
        glass: "inset 0 1px 0 rgba(255,255,255,0.1), 0 18px 70px rgba(0,0,0,0.35)",
      },
      backgroundImage: {
        heading: "linear-gradient(180deg, #646973 0%, #BBCCD7 100%)",
        aurora: "radial-gradient(circle at 20% 10%, rgba(108, 242, 255, .16), transparent 35%), radial-gradient(circle at 78% 24%, rgba(216, 255, 96, .13), transparent 32%), radial-gradient(circle at 55% 80%, rgba(255, 122, 77, .11), transparent 36%)",
      },
    },
  },
  plugins: [],
};

export default config;
