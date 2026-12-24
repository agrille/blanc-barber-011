/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        inkblack: '#070708',
        charcoal: '#121215',
        flash: '#F2F0EB',
        flashalt: '#E8E5DE',
        oxblood: '#A61720',
        chrome: '#B8B9BE',
        ash: '#7C7D82',
      },
      fontFamily: {
        display: ['"Unbounded"', '"Public Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Public Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        title: '-0.03em',
        display: '-0.04em',
      },
    },
  },
  plugins: [],
};
