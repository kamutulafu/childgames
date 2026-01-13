/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        'kid-red': '#FF6B6B',
        'kid-yellow': '#FFD93D',
        'kid-blue': '#4D96FF',
        'kid-green': '#6BCB77',
        'kid-purple': '#9D4EDD',
        'kid-orange': '#FF9F1C',
      },
      fontFamily: {
        'rounded': ['"Nunito"', 'sans-serif'],
      },
      fontSize: {
        'huge': '15rem',
      },
      animation: {
        'bounce-slow': 'bounce 3s infinite',
        'wiggle': 'wiggle 1s ease-in-out infinite',
      },
      keyframes: {
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        }
      }
    },
  },
  plugins: [],
};