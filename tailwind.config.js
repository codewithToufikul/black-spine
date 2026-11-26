/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          main: '#080808',
          secondary: '#101010',
        },
        surface: {
          DEFAULT: '#151515',
          elevated: '#1B1B1B',
          subtle: '#111111',
        },
        txt: {
          primary: '#F5F5F5',
          secondary: '#A0A0A0',
          muted: '#666666',
          faint: '#444444',
        },
        border: {
          subtle: '#1C1C1C',
          DEFAULT: '#252525',
          medium: '#2E2E2E',
          strong: '#3E3E3E',
        },
        accent: '#FFFFFF',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      letterSpacing: {
        widest: '0.22em',
        kicker: '0.18em',
      },
      fontSize: {
        '2xs': '0.6875rem',
      },
    },
  },
  plugins: [],
}
