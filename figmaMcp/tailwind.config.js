/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-black': '#000000',
        'brand-gray': '#6C6C6C',
        'divider': '#DBE0EC',
        'brand-blue': '#2683EB',
        'primary-red': '#A41045',
        'primary-dark': '#0A0C10',
        'grey': '#B9B9B9',
        'light-grey': '#D8D8D8',
        'blue-grey': '#95A1AD',
        'secondary-pink': '#E52996',
        'secondary-blue': '#18457C',
      },
      fontFamily: {
        'sans': ['Radio Canada Big', 'Inter', 'sans-serif'],
        'serif': ['Source Serif Pro', 'serif'],
        'mono': ['Geist Mono', 'monospace'],
        'irish': ['Irish Grover', 'cursive'],
        'lateef': ['Lateef', 'serif'],
        'inter': ['Inter', 'sans-serif'],
        'acme': ['Acme', 'sans-serif'],
      },
      spacing: {
        'hero-pad-top': '140px',
      },
      borderRadius: {
        'card': '24px',
      }
    },
  },
  plugins: [],
}
