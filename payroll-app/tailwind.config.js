/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#5B2C83',
          50: '#F1E6F8',
          100: '#E3CCF1',
          200: '#C7A0E3',
          300: '#AB74D6',
          400: '#8F48C8',
          500: '#5B2C83',
          600: '#4A236B',
          700: '#3A1B52',
          800: '#29123A',
          900: '#190922',
        },
        accent: {
          DEFAULT: '#D4AF37',
          50: '#FBF7E6',
          100: '#F7EFCF',
          200: '#F0E0A1',
          300: '#E8D173',
          400: '#E1C245',
          500: '#D4AF37',
          600: '#A88A2C',
          700: '#7D6721',
          800: '#524416',
          900: '#27210B',
        },
      },
    },
  },
  plugins: [],
};
