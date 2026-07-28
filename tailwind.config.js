/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          bg: '#0B0E14',
          surface: '#131826',
          surface2: '#1A2032',
          border: '#242C40',
        },
        text: {
          primary: '#E8E6E1',
          secondary: '#8B93A6',
          muted: '#5A6478',
        },
        thermal: {
          cold: '#3A2E6E',
          violet: '#5B4B8F',
          magenta: '#C2477C',
          orange: '#FF7A45',
          amber: '#FFA33F',
          hot: '#FFD23F',
        },
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'monospace'],
        sans: ['"IBM Plex Sans"', 'sans-serif'],
      },
      backgroundImage: {
        ironbow:
          'linear-gradient(90deg, #0B0E14 0%, #3A2E6E 25%, #C2477C 55%, #FF7A45 78%, #FFD23F 100%)',
      },
    },
  },
  plugins: [],
}
