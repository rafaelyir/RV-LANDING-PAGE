import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        rvBlue: "#002cb0",
        ink: "#101114",
        cream: "#f8f5ef",
        beige: "#efe6d8",
        gold: "#ad8a3a"
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "sans-serif"],
        display: ["var(--font-cinzel)", "serif"],
        editorial: ["var(--font-lora)", "serif"]
      },
      boxShadow: {
        "soft": "0 16px 50px -26px rgba(0, 20, 80, 0.35)"
      }
    },
  },
  plugins: [],
} satisfies Config;
