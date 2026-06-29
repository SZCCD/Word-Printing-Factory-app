import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'ink-black': '#1a1a1a',
        'ink-gray': '#4a4a4a',
        'newsprint': '#faf8f0',
        'paper-yellow': '#f5e6c8',
        'dogear': '#d4a76a',
        'ink-green': '#2d5a3f',
        'hot-red': '#c41e3a',
      },
      fontFamily: {
        serif: ['Georgia', 'serif'],
        sans: ['system-ui', '-apple-system', 'sans-serif'],
        mono: ['Menlo', 'Consolas', 'monospace'],
      },
      borderRadius: {
        'box': '12px',
        'paper': '8px',
      },
      spacing: {
        'card-gap': '16px',
        'paper-pad': '24px',
        'page-x': '20px',
      },
    },
  },
  plugins: [],
} satisfies Config
