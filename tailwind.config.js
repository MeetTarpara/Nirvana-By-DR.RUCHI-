/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F9F3ED',      // Warm Alabaster: page background + header
        linen: '#EFE6DD',      // Soft Linen: cards, subtle sections
        sage: { DEFAULT: '#4A6B5D', dark: '#3B574A' }, // Botanical Sage: buttons, links, icons
        terracotta: { DEFAULT: '#B57C6A', dark: '#8F5646' }, // badges/highlights; dark = text on light bg
        espresso: '#1E1B18',   // headings, body text, nav
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Figtree"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(30,27,24,0.06), 0 8px 24px -12px rgba(30,27,24,0.18)',
      },
    },
  },
  plugins: [],
};
