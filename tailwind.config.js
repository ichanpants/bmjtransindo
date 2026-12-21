/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0B0D0F',
        surface: '#14171C',
        gold: { DEFAULT: '#D4AF37', hover: '#E5C76B' },
        ink: '#F5F3EE',
        mute: '#A3A8B2',
        ok: '#2ECC71',
        bad: '#E74C3C',
        wa: '#25D366',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      borderColor: { gold: 'rgba(212,175,55,0.22)' },
    },
  },
  plugins: [],
}
