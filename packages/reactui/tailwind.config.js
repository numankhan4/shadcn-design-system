// Import Tailwind theme directly from the design-tokens package (no duplication!)
const { getTailwindTheme } = require('@c4/design-tokens/tailwind');

module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    '!./node_modules',
    '../../apps/demo/app/**/*.{js,ts,jsx,tsx}',
    '../../apps/demo/pages/**/*.{js,ts,jsx,tsx}'
  ],
  darkMode: ["class", 'class'],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px'
      }
    },
    extend: {
      ...getTailwindTheme(),
    }
  },
  plugins: [require("tailwindcss-animate")],
};