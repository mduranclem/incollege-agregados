/** @type {import('tailwindcss').Config} */
// Marca inCollege (manual edición 01, diciembre 2026): verde, negro y blanco.
// Los grises y los verdes "light" y "tint" son derivados para la interfaz oscura.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#00A099',
          dark: '#008781',
          light: '#5FD0CA', // texto sobre el verde oscuro
          tint: '#0C2B29',
        },
        ink: '#000000',
        card: '#141616',
        surface: '#1F2323',
        line: '#2E3333',
        fg: { DEFAULT: '#FFFFFF', soft: '#D6DADA' },
        muted: '#A9B0B0',
        faint: '#929A9A',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        title: ['"Barlow Condensed"', '"Arial Narrow"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
