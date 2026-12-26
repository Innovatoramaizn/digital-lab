/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brutal: {
          dark: '#0a0a0a',
          medium: '#1f1f1f',
          light: '#2a2a2a',
          accent: '#e86c0e',
        },
        morph: {
          pink: '#ffb3ba',
          blue: '#a1c4fd',
          lavender: '#e0e7ff',
        },
        glass: {
          background: 'rgba(255, 255, 255, 0.18)',
          border: 'rgba(255, 255, 255, 0.3)',
        },
      },
      boxShadow: {
        neo: '5px 5px 0px #0a0a0a, -5px -5px 0px #2a2a2a',
        glass: '0 4px 20px rgba(0,0,0,0.2)',
      },
      borderRadius: {
        neo: '8px',
      },
    },
  },
  plugins: [],
}
