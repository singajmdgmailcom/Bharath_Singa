/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  safelist: [
    'bg-accent/8',
    'min-h-[32px]',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: '#F0F4F0',
        accent: '#00C896',
        'accent-dark': '#00A87E',
        primary: '#0D1117',
        secondary: '#4A5568',
        card: '#FFFFFF',
        border: '#E2E8F0',
        dark: {
          bg: '#0D1117',
          card: '#161B22',
          border: '#21262D',
          secondary: '#8B949E',
        }
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
