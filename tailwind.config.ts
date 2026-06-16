import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 절제된 네이비/그레이 B2B 톤. 필요 시 값만 교체.
        navy: {
          50: "#eef2f7",
          100: "#d6dfeb",
          600: "#1e3a5f",
          700: "#17304f",
          800: "#112540",
          900: "#0c1c30",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "Pretendard",
          "system-ui",
          "sans-serif",
        ],
      },
      maxWidth: {
        container: "1200px",
      },
    },
  },
  plugins: [],
};

export default config;
