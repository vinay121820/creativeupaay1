/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#5030E5',
        secondary: '#787486',
        background: '#E7E8EA',
        card: '#F5F5F5',
        text: '#0D062D',
        orange: '#FFA500',
        green: '#7AC555',
        purple: '#E4CCFD',
        blue: '#76A5EA',
        red: '#D8727D',
        yellow: '#FBCB18',
        gray: {
          100: '#F5F5F5',
          200: '#DBDBDB',
          300: '#E0E0E0',
          400: '#C4C4C4',
          500: '#787486',
          600: '#625F6D',
          700: '#0D062D',
        }
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'xl': '16px',
        'lg': '10px',
        'md': '6px',
      },
      boxShadow: {
        'card': '0px 44px 84px 6px rgba(216, 217, 219, 1)',
        'blur': '0px 1px 0.8px 0px rgba(0, 0, 0, 0.5)',
      }
    },
  },
  plugins: [],
}
