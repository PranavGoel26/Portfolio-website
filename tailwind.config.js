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
        night: {
          900: '#120a2e',
          800: '#1e1245',
          700: '#2d1b69',
          100: '#e0d4fc',
        },
        brand: {
          primary: '#8b5cf6',
          secondary: '#ec4899',
          accent: '#06b6d4',
        }
      },
      fontFamily: {
        // Outfit for headings (Bold/Modern), Inter for body text
        sans: ['Inter', 'sans-serif'],
        heading: ['Outfit', 'sans-serif'], 
      }
    },
  },
  plugins: [],
}

