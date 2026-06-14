/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        radar: {
          bg: '#05051a',
          surface: '#0c0c2a',
          card: '#111130',
          border: '#1c1c50',
          blue: '#00c8ff',
          magenta: '#e800a8',
          text: '#e8e8ff',
          muted: '#6666aa',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}
