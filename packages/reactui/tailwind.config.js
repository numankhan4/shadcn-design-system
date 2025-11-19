// const { getTailwindTheme } = require('@c4/design-tokens/tailwind');
const tokens = require('@c4/design-tokens/dist/tailwind.tokens.js');

module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './src/**/*.stories.{js,ts,jsx,tsx}',
    '!./node_modules'
  ],
  darkMode: 'class',
  theme: {
    extend: {},
  },
};