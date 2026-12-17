import type { Config } from 'tailwindcss';

// The app's own palette (CuboTimer app/globals.css): the near-black Oscuro theme, the Claro theme
// for the one light section. Only the tokens the page uses. Kept in sync by hand, since this
// is a separate Next.js project.
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        fondo: '#0d0d0f',
        mesa: '#18181b',
        veta: '#2a2a2f',
        texto: '#efeee9',
        verde: '#1fc26f',
        claro: {
          texto: '#131316',
        },
      },
      fontFamily: {
        display: ['var(--font-martian)', 'ui-monospace', 'monospace'],
        sans: ['var(--font-instrument)', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        'out-soft': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
