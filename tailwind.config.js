/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        aegean: '#0B3D2E',
        'aegean-deep': '#072A1F',
        'aegean-mid': '#0F5240',
        linen: '#F5F0E8',
        'linen-dark': '#E8E0D0',
        brass: '#8A7A5B',
        'brass-light': '#A8976E',
        coral: '#D4736A',
      },
      fontFamily: {
        fraunces: ['Fraunces', 'serif'],
        sans: ['DM Sans', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.5em',
        'ultra-wide': '0.35em',
      },
    },
  },
  plugins: [],
};