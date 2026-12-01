import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.{md,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        trax: {
          black: '#0E0F11',
          white: '#F4F3EF',
          red:   '#E03030',
          grey:  '#8E9196',
        },
        // The calendar's own theme (light + dark), set by .cal in globals.css.
        cal: {
          bg:      'rgb(var(--cal-bg) / <alpha-value>)',
          surface: 'rgb(var(--cal-surface) / <alpha-value>)',
          text:    'rgb(var(--cal-text) / <alpha-value>)',
          muted:   'rgb(var(--cal-muted) / <alpha-value>)',
          line:    'rgb(var(--cal-line) / <alpha-value>)',
          accent:  'rgb(var(--cal-accent) / <alpha-value>)',
          ochre:   'rgb(var(--cal-ochre) / <alpha-value>)',
        },
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      letterSpacing: {
        'trax-wide': '0.05em',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.6s ease-out',
      },
    },
  },
  plugins: [],
};

export default config;
