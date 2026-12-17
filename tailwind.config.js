/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        onyx: {
          950: '#070709',
          900: '#0B0B0E',
          850: '#101116',
          800: '#16181F',
          700: '#22252E',
          600: '#323642',
          400: '#8B909E',
          300: '#B5BAC7',
          100: '#ECEEF2',
        },
        signal: {
          orange: '#FF5A1F',
          amber: '#F59E0B',
          olive: '#7A8662',
          emerald: '#10B981',
        }
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'engineered-grid':
          'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
      },
      backgroundSize: {
        'engineered-grid': '48px 48px',
      },
    },
  },
  plugins: [],
}
