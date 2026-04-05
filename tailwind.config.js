/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        'space-dark': '#0f172a',
        'space-darker': '#020617',
        'neon-green': '#10b981',
        'neon-red': '#ef4444',
        'neon-gold': '#f59e0b',
      },
      boxShadow: {
        'anti-gravity': '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        'neon-green-glow': '0 0 15px rgba(16, 185, 129, 0.5)',
        'neon-red-glow': '0 0 15px rgba(239, 68, 68, 0.5)',
        'neon-gold-glow': '0 0 15px rgba(245, 158, 11, 0.5)',
      }
    },
  },
  plugins: [],
}
