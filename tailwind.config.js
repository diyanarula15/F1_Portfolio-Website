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
        'bone': '#f2ede4',         // Sunlit Italian travertine plaster
        'linen': '#e7dfd1',        // Recessed architectural wall reveal & print surface
        'paper': '#f9f6f0',        // Crisp sunlit highlight surface
        'ink': '#181614',          // Warm deep espresso-carbon ink & window bezel
        'ink-secondary': '#4d4640',// Effortless readable warm umber charcoal
        'ink-muted': '#7e756d',    // Warm travertine stone captions & metadata
        'rosso': '#b4222c',        // Velvety Scuderia Maranello crimson
        'rosso-hover': '#941922',  // Deep lacquer hover red
        'modena': '#a67a29',       // Warm antique Modena brass
        'sage': '#4d6051',         // Parco di Monza cypress sage
        'ivory': '#f2ede4',        // Warm travertine ink on dark espresso surfaces
        'stone': '#a89f95',        // Muted warm slate on dark espresso surfaces
      },
      fontFamily: {
        'serif': ['"Instrument Serif"', 'Georgia', 'serif'],
        'sans': ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        'mono': ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    }
  },
  plugins: [],
}
