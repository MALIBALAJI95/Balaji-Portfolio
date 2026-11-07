/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        netflix: {
          black: '#080808',
          dark: '#141414',
          card: '#1C1C1C',
          cardHover: '#252525',
          red: '#E50914',
          redDark: '#B20710',
          redGlow: 'rgba(229, 9, 20, 0.4)',
          text: '#FFFFFF',
          textMuted: '#B3B3B3',
          textSubtle: '#737373',
          border: '#2A2A2A',
          borderLight: '#3D3D3D',
        },
      },
      fontFamily: {
        bebas: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s infinite linear',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(to top, #080808 0%, rgba(8,8,8,0.7) 40%, rgba(8,8,8,0.2) 100%)',
        'card-gradient': 'linear-gradient(180deg, rgba(28,28,28,0) 0%, rgba(20,20,20,0.95) 80%, #141414 100%)',
      },
    },
  },
  plugins: [],
}
