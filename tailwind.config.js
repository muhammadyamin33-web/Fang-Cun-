/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        eink: {
          bg: '#F5F5F5',    // Light Gray Background
          ink: '#2C2C2C',   // Dark Gray Ink
          black: '#000000', // Pure Black
          white: '#FFFFFF', // Pure White
          accent: '#000000', // Accent Color
          danger: '#EF4444', // Red Warning
        }
      },
      fontFamily: {
        sans: ['Inter', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
