/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        tx: 'var(--tx)',
        mu: 'var(--mu)',
        ln: 'var(--ln)',
        ac: 'var(--ac)',
        ac2: 'var(--ac2)',
        ac3: 'var(--ac3)',
        card: 'var(--card)',
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      keyframes: {
        blink: { '50%': { opacity: '0' } },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulse3d: {
          '70%': { boxShadow: '0 0 0 14px rgba(34,211,238,0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(34,211,238,0)' },
        },
      },
      animation: {
        blink: 'blink 1s steps(2) infinite',
        float: 'float 6s ease-in-out infinite',
        pulse3d: 'pulse3d 2s infinite',
      },
    },
  },
  plugins: [],
}
