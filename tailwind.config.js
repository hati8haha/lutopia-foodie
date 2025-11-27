/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warm Earth Tones - Primary
        earth: {
          50: '#faf8f5',
          100: '#f5f0e8',
          200: '#e8dcc8',
          300: '#d4c2a3',
          400: '#c0a87e',
          500: '#a8895e', // Main earth tone
          600: '#8f7148',
          700: '#6f5637',
          800: '#4f3d28',
          900: '#2f251a',
        },
        // Muted Green - Secondary
        nature: {
          50: '#f4f7f4',
          100: '#e6ede6',
          200: '#c8d9c8',
          300: '#a8c3a8',
          400: '#88ad88',
          500: '#6b956b', // Main nature tone
          600: '#567856',
          700: '#425d42',
          800: '#2e422e',
          900: '#1a281a',
        },
        // Soft Sunlight - Accent
        sunlight: {
          50: '#fefcf3',
          100: '#fdf8e3',
          200: '#faefc4',
          300: '#f6e4a0',
          400: '#f2d97c',
          500: '#e8c547', // Main sunlight accent
          600: '#d4af2d',
          700: '#b5941f',
          800: '#8a7015',
          900: '#5c4b0e',
        },
        // Warm neutrals
        warmGray: {
          50: '#fafaf9',
          100: '#f5f5f3',
          200: '#e8e7e3',
          300: '#d4d3ce',
          400: '#a8a69f',
          500: '#6e6c65',
          600: '#58564f',
          700: '#45433d',
          800: '#2d2c28',
          900: '#1a1918',
        }
      },
      fontFamily: {
        serif: ['Noto Serif TC', 'Georgia', 'serif'],
        sans: ['Noto Sans TC', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'soft': '1rem',
      },
    },
  },
  plugins: [],
}
