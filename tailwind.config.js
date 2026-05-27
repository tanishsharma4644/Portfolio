/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        background: '#09090B',
        surface: 'rgba(24, 24, 27, 0.65)',
        surfaceSolid: '#18181B',
        primary: '#F4F4F5', 
        secondary: '#A1A1AA', 
        accent: '#818cf8', // indigo-400
        accentHover: '#6366f1', // indigo-500
        border: 'rgba(255, 255, 255, 0.08)', 
      },
      fontFamily: {
        display: ['"Outfit"', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.3)',
        'soft': '0 10px 40px -10px rgba(0, 0, 0, 0.5)',
        'card': '0 4px 20px -2px rgba(0, 0, 0, 0.4)',
        'glow': '0 0 20px rgba(129, 140, 248, 0.3)',
      }
    },
  },
  plugins: [],
}
