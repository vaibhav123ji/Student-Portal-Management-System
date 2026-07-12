/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#0F1730',
          800: '#131B31',
          700: '#1F2B4D',
          600: '#28376399',
          500: '#2C3E6B',
        },
        gold: {
          300: '#E4C77B',
          500: '#C79A3D',
          600: '#AD8331',
        },
        paper: '#EEF0F4',
        ink: {
          900: '#1B2030',
          500: '#5B6272',
          300: '#8A90A0',
        },
        border: '#DDE1E8',
        success: '#2F7D5C',
        danger: '#B23A2E',
      },
      fontFamily: {
        display: ['"Source Serif 4"', 'Georgia', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(19,27,49,0.06), 0 1px 8px rgba(19,27,49,0.04)',
      },
    },
  },
  plugins: [],
}