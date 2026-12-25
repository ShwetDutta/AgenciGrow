/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './index.tsx',
    './App.tsx',
    './components/**/*.{ts,tsx}',
    './data/**/*.{ts,tsx}',
    './constants/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Unified dark architectural surfaces
        canvas: '#171716',
        surface: {
          DEFAULT: '#20201F',
          tertiary: '#292927',
          elevated: '#30302E',
        },
        obsidian: '#111111',

        // Unified typography & accent
        ivory: '#F2F0EA',
        secondary: '#C5C3BD',
        muted: '#92918B',
        accent: '#A7A9AC',
        metallic: '#A7A9AC',

        // Hairline borders
        line: {
          DEFAULT: 'rgba(242, 240, 234, 0.18)',
          subtle: 'rgba(242, 240, 234, 0.10)',
        },

        // Functional states
        success: '#5E8A6E',
        error: '#C96B63',
      },
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', '"Times New Roman"', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      transitionDuration: {
        fast: '180ms',
        normal: '400ms',
        slow: '800ms',
      },
      borderRadius: {
        brand: '2px',
        frame: '4px',
      },
      maxWidth: {
        editorial: '1280px',
      },
    },
  },
  plugins: [],
};
