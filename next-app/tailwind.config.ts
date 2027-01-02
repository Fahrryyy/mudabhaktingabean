import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/pages/**/*.{js,ts,jsx,tsx,mdx}", "./src/components/**/*.{js,ts,jsx,tsx,mdx}", "./src/app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          yellow: "#FFBB5C",
          orange: "#FF9B50",
          coral: "#E25E3E",
          red: "#C63D2F",
          white: "#FFFFFF"
        }
      },
      fontFamily: { sans: ["var(--font-plus-jakarta-sans)", "sans-serif"] }
    }
  },
  plugins: []
};

export default config;
