/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ["./index.html","./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef2ff', 100: '#e0e7ff', 200: '#c7d2fe', 300: '#a5b4fc',
          400: '#818cf8', 500: '#6366f1', 600: '#4f46e5', 700: '#4338ca', 800: '#3730a3', 900: '#312e81'
        },
        accent: {
          500: '#22d3ee', 600: '#06b6d4', 700: '#0891b2'
        },
        surface: {
          900: '#0b1020', 800: '#0f172a', 700: '#111827'
        }
      },
      boxShadow: {
        glow: '0 0 0 3px rgba(99, 102, 241, 0.35)'
      },
      transitionTimingFunction: {
        elastic: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
      }
    }
  },
  plugins: []
}


