/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#0B2350', 900: '#071833', 800: '#0B2350', 700: '#123272', 600: '#1A429A' },
        brand: { DEFAULT: '#1557E0', 50: '#EEF3FE', 100: '#DCE7FD', 500: '#1557E0', 600: '#0F47BD', 700: '#0C3A99' },
        sun: { DEFAULT: '#F9C22E', 100: '#FEF3D1', 500: '#F9C22E', 600: '#E0A90F' },
        ink: { DEFAULT: '#0C1B3A', 500: '#56657F', 300: '#9AA6BC' },
        line: '#E4EAF4',
        canvas: '#F5F7FB',
      },
      fontFamily: { sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'] },
      boxShadow: { card: '0 1px 2px rgba(12,27,58,.04), 0 8px 24px rgba(12,27,58,.06)', lift: '0 20px 50px rgba(11,35,80,.18)' },
      borderRadius: { xl2: '1.25rem' },
      keyframes: { float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } }, ping2: { '0%': { transform: 'scale(1)', opacity: '.6' }, '100%': { transform: 'scale(2.6)', opacity: '0' } } },
      animation: { float: 'float 5s ease-in-out infinite', ping2: 'ping2 1.8s ease-out infinite' },
    },
  },
  plugins: [],
}
