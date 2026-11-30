/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0faf3',
          100: '#dcf3e3',
          200: '#bbe6ca',
          300: '#8ad3a6',
          400: '#52b97c',
          500: '#2f9d5e',
          600: '#1f7f4a',
          700: '#19663d',
          800: '#175133',
          900: '#14432c',
        },
      },
      boxShadow: {
        card: '0 2px 14px rgba(20, 67, 44, 0.08)',
      },
      keyframes: {
        sheetUp: { '0%': { transform: 'translateY(40px)', opacity: 0 }, '100%': { transform: 'translateY(0)', opacity: 1 } },
        fadeIn: { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
      },
      animation: {
        sheetUp: 'sheetUp .25s ease-out',
        fadeIn: 'fadeIn .2s ease-out',
      },
    },
  },
  plugins: [],
}
