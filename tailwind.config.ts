import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./sections/**/*.{js,ts,jsx,tsx,mdx}",
    "./page/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      "2xl": "1960px", // desktop besar
      xl: "1440px",    // desktop
      lg: "1280px",    // laptop
      md: "1024px",    // tablet
      sm: "640px",     // mobile landscape
      xs: "375px",     // mobile portrait
    },
    extend: {
      colors: {
        primary: "#1E293B",
        secondary: "#FACC15",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
