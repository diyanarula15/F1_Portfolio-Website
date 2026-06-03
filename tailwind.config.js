/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./App.tsx"
  ],
  theme: {
    extend: {
      colors: {
        'midnight': '#0f0c29',
        'deep-purple': '#240b36',
        'neon-pink': '#ff00cc',
        'cyan-ice': '#00d4ff',
        'rose-gold': '#b76e79',
        'silver': '#e2e8f0',
        'carbon': '#1a1a1a',
        'gold': '#ffd700',
        'bronze': '#cd7f32',
      },
      fontFamily: {
        'display': ['"Racing Sans One"', 'sans-serif'],
        'mono': ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'carbon-fiber': "radial-gradient(black 15%, transparent 16%), radial-gradient(black 15%, transparent 16%)",
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
      }
    }
  },
  plugins: [],
}
