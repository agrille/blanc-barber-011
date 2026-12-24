/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bone: '#F4F2EE',
        paper: '#FAF9F6',
        carbon: '#0E0C0B',
        charcoal: '#191614',
        oxblood: '#8B1E24',
        ink: '#141210',
        stone: '#5D5852',
      },
      fontFamily: {
        sans: ['"Public Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        title: '-0.025em',
        display: '-0.03em',
      },
    },
  },
  plugins: [],
};
