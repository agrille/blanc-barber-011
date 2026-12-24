/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bone: '#F3F1EC',
        stone: '#E5E1D8',
        obsidian: '#0A0A0A',
        charcoal: '#141416',
        crimson: '#C81E1E',
        ink: '#1A1A1A',
      },
      fontFamily: {
        display: ['"Anton"', 'sans-serif'],
        avant: ['"Syne"', 'sans-serif'],
        sans: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        editorial: '-0.03em',
        micro: '0.18em',
      },
      animation: {
        'spin-slow': 'spin 22s linear infinite',
        marquee: 'marquee 30s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
