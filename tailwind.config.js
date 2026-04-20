/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Using class strategy for dark mode
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FCA311', // Vibrant yellow-orange from the image
          50: '#fffdf5',
          100: '#fff9e6',
          200: '#ffefc2',
          300: '#ffe294',
          400: '#ffd05c',
          500: '#fca311',
          600: '#e58700',
          700: '#bf6500',
          800: '#994f00',
          900: '#7d4104',
        },
        dark: {
          DEFAULT: '#0a0a0a', // Deep black
          card: '#111111', 
          border: '#333333',
        },
        light: {
          DEFAULT: '#f6f5f2', // Off-white/cream background
          card: '#ffffff',
          border: '#e5e5e5',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'blob': 'blob 7s infinite',
        'marquee': 'marquee 25s linear infinite',
      },
      keyframes: {
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        }
      }
    },
  },
  plugins: [],
}
