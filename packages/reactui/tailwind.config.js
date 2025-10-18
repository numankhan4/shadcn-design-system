const { getTailwindTheme } = require('@c4/design-tokens/tailwind');

module.exports = {
  content: [
     './src/**/*.{js,ts,jsx,tsx}',
  '!./node_modules'
  ],
  darkMode: 'class',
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