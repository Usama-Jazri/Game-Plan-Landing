/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'midnight-green': {
          DEFAULT: '#003333',
          100: '#000a0a',
          200: '#001414',
          300: '#001f1f',
          400: '#002929',
          500: '#003333',
          600: '#008f8f',
          700: '#00ebeb',
          800: '#47ffff',
          900: '#a3ffff'
        },
        'dark-green': {
          DEFAULT: '#1a3a2c',
          100: '#050b09',
          200: '#0a1711',
          300: '#0f221a',
          400: '#142d22',
          500: '#1a3a2c',
          600: '#347358',
          700: '#4eaf85',
          800: '#89caae',
          900: '#c4e4d6'
        },
        'eerie-black': {
          DEFAULT: '#1e1e1e',
          100: '#060606',
          200: '#0c0c0c',
          300: '#121212',
          400: '#181818',
          500: '#1e1e1e',
          600: '#4b4b4b',
          700: '#787878',
          800: '#a5a5a5',
          900: '#d2d2d2'
        },
        'aquamarine': {
          DEFAULT: '#02f69d',
          100: '#003120',
          200: '#01633f',
          300: '#01945f',
          400: '#02c67e',
          500: '#02f69d',
          600: '#31fdb2',
          700: '#65fdc5',
          800: '#98fed9',
          900: '#ccfeec'
        },
        'old-gold': {
          DEFAULT: '#dfc553',
          100: '#342c09',
          200: '#675813',
          300: '#9b841c',
          400: '#cfb026',
          500: '#dfc553',
          600: '#e6d175',
          700: '#ecdd98',
          800: '#f2e8ba',
          900: '#f9f4dd'
        }
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
    },
  },
  plugins: [],
};