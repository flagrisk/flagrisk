/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,tsx}', './components/**/*.{js,ts,tsx}'],

  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: '#BAC848',
        grey: '#A6A6A6',
        mutedCustom: '#666C6C',
        placeholder: '#757A86',
      },
    },
  },
  plugins: [],
};
