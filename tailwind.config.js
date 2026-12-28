/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        slate: {
          950: '#020617',
        },
        brand: {
          purple: '#543ab7',
          cyan: '#00acc1',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Lato', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
