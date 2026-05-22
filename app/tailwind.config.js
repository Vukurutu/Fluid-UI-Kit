/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        ui: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Roboto Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        primary: {
          DEFAULT: '#114B6B',
          light: '#1D83B9',
          dark: '#0E4260',
          soft: 'rgba(17,75,107,0.08)',
          soft2: 'rgba(17,75,107,0.15)',
        },
        secondary: {
          DEFAULT: '#E26C09',
        },
        success: '#059669',
        warning: '#F97316',
        error: '#DC2626',
      },
      boxShadow: {
        low: '0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)',
        mid: '0 4px 8px 3px rgba(0,0,0,0.1), 0 1px 3px rgba(0,0,0,0.2)',
        high: '0 25px 50px -12px rgba(0,0,0,0.25)',
      },
    },
  },
  plugins: [],
}
