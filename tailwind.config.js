/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        feud: {
          navy: '#0b1f63',
          royal: '#1c2f9e',
          gold: '#ffcf3f',
          ember: '#ff6b35',
          cream: '#fff6e0',
        },
      },
      fontFamily: {
        display: ['"Poppins"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      boxShadow: {
        panel: '0 10px 0 rgba(0,0,0,0.25), 0 18px 30px rgba(0,0,0,0.35)',
      },
    },
  },
  plugins: [],
};
