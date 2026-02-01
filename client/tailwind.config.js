/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          neonBlue: '#00f3ff',
          neonPurple: '#bc13fe',
          darkBg: '#0a0a12',
          glass: 'rgba(255, 255, 255, 0.05)'
        },
        fontFamily: {
          orbitron: ['sans-serif'], 
          inter: ['sans-serif']
        }
      },
    },
    plugins: [],
  }