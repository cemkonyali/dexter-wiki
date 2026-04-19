/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blood: {
          50: '#fff1f1',
          100: '#ffe1e1',
          200: '#ffc7c7',
          300: '#ffa0a0',
          400: '#ff6b6b',
          500: '#f83b3b',
          600: '#e51c1c',
          700: '#c21212',
          800: '#a01313',
          900: '#841717',
          950: '#480707',
        },
      },
      fontFamily: {
        'display': ['"Special Elite"', 'serif'],
        'body': ['"Crimson Text"', 'serif'],
        'mono': ['"Courier Prime"', 'monospace'],
      },
    },
  },
  plugins: [],
}
