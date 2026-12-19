import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Institutional Trust Palette
        'apex-bg-light': '#F8F9FA',
        'apex-bg-dark': '#0F172A',
        'apex-primary': '#1E3A8A',      // Deep Royal Blue (Primary Action)
        'apex-primary-hover': '#1E40AF',
        'apex-positive': '#10B981',     // Emerald (Growth/Earnings)
        'apex-negative': '#EF4444',     // Muted Coral (Warnings/Loss)
        'apex-border': '#E2E8F0',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
      },
      boxShadow: {
        'institutional': '0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px 0 rgba(0, 0, 0, 0.03)',
      }
    },
  },
  plugins: [],
};
export default config;