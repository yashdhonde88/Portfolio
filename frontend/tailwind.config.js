/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        space: {
          void: '#030014',
          card: '#09031D',
          border: '#2A0E61',
          violet: '#7042f8',
          lavender: '#b49bff',
          cyan: '#22d3ee',
        },
        bg: {
          main: '#030014',
          secondary: '#09031D',
          card: '#0D0628',
        },
        accent: {
          primary: '#7042f8',
          secondary: '#b49bff',
          cyan: '#22d3ee',
        },
        text: {
          primary: '#FFFFFF',
          secondary: '#9CA3AF',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
        cursive: ['Cedarville Cursive', 'cursive'],
      },
      boxShadow: {
        'cosmic-nav': '0 10px 30px -10px rgba(42, 14, 97, 0.5)',
        'cosmic-card': '0 0 25px rgba(112, 66, 248, 0.18)',
      },
    },
  },
  plugins: [],
}
