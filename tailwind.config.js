/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2563EB",
        foreground: "#0F172A",
        "muted-foreground": "#6B7280",
        destructive: "#DC2626",
      },
    },
  },
  plugins: [],
};
