/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        "primary": "#137fec",
        "background-light": "#f6f7f8",
        "background-dark": "#101922",
        "charcoal-dark": "#1a242e",
        "charcoal-drawer": "#1a242f",
        "drawer-bg": "#1e262f",
        "input-bg": "#1e262f",
        "surface-dark": "#1e293b",
        "navy-dark": "#0a0f18",
        "charcoal": "#1a1f26",
        "input-border": "#2d353f",
        "text-muted": "#8e9aaf",
      },
      fontFamily: {
        "display": ["Inter", "sans-serif"]
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "2xl": "1rem",
        "3xl": "1.5rem",
        "full": "9999px"
      },
    },
  },
  plugins: [],
}
