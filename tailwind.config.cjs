/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './App.tsx', './components/**/*.{ts,tsx}', './publicApp/**/*.{ts,tsx}'],
  theme: {
    extend: {}
  },
  plugins: [
    // Height to spare. Written `md:roomy:`, it is a desktop window and not a phone on its side.
    ({ addVariant }) => addVariant('roomy', '@media (min-height: 700px)')
  ]
};
