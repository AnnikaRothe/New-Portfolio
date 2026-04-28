/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          pink: '#ff006e',
          green: '#00ff88',
          violet: '#aa00ff',
          cyan: '#00ffff',
        },
      },
      boxShadow: {
        'neon-pink': '0 0 10px #ff006e, 0 0 20px #ff006e, 0 0 40px #ff006e',
        'neon-green': '0 0 10px #00ff88, 0 0 20px #00ff88, 0 0 40px #00ff88',
        'neon-violet': '0 0 10px #aa00ff, 0 0 20px #aa00ff, 0 0 40px #aa00ff',
        'neon-cyan': '0 0 10px #00ffff, 0 0 20px #00ffff, 0 0 40px #00ffff',
      },
      textShadow: {
        'neon-pink': '0 0 10px #ff006e, 0 0 20px #ff006e',
        'neon-green': '0 0 10px #00ff88, 0 0 20px #00ff88',
        'neon-violet': '0 0 10px #aa00ff, 0 0 20px #aa00ff',
      },
    },
  },
  plugins: [],
}
