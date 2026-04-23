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
        cream: '#FAF9F6',
        sage: {
          50:  '#f4f7f3',
          100: '#e6ede5',
          200: '#cddacb',
          300: '#a8bfa5',
          400: '#7d9e79',
          500: '#5c7e59',
          600: '#4F5D4C',
          700: '#3d4a3a',
          800: '#2f3a2d',
          900: '#1f2620',
        },
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans:  ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
    },
  },
  safelist: [
    { pattern: /^(bg|text|border|ring)-(sage|cream)/, variants: ['hover', 'group-hover'] },
  ],
  plugins: [],
}
