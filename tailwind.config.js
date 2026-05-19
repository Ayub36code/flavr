/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './App.tsx'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#fff4ee',
          100: '#ffe6d5',
          200: '#ffc9aa',
          300: '#ffa374',
          400: '#ff703c',
          500: '#FF4D00',
          600: '#e63c00',
          700: '#bf2d00',
          800: '#9a2506',
          900: '#7c220a',
        },
        surface: {
          DEFAULT: '#FFFAF7',
          dark: '#1A1209',
        },
        muted: '#9C8E85',
        card: '#FFFFFF',
        'card-dark': '#2A1F17',
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};
