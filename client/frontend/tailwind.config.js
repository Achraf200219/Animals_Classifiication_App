/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'zoo-green': {
          50: '#f0f9e8',
          100: '#d9f0c7',
          200: '#bfe59b',
          300: '#a5d6a7',
          400: '#87bf65',
          500: '#4caf50',
          600: '#2e7d32',
          700: '#1b5e20',
          800: '#104d16',
          900: '#0a3d0f',
        },
      },
      fontFamily: {
        'fredoka': ['Fredoka', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
