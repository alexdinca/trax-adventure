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
          // Design refresh (docs/design-refresh-plan.md §6.1). The four above
          // stay for /app, the briefings and the calendar.
          ink:          '#0E0F11',
          bone:         '#E8E0CC',
          paper:        '#F4F1E8',
          burgundy:     '#8C1D18',
          'burgundy-hi':'#A3251F',
          ochre:        '#D0A564',
          'ochre-deep': '#8A6424',
          stone:        '#5C5850',
          ash:          '#B4B1A8',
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
        // Loaded with next/font in app/layout.tsx. Public pages read everything
        // in Plex Sans; /app and the briefings keep Inter for font-body
        // (--font-body-face is switched in globals.css).
        sans: ['var(--font-plex-sans)', '"IBM Plex Sans"', 'sans-serif'],
        body: ['var(--font-body-face)', '"IBM Plex Sans"', 'sans-serif'],
        mono: ['var(--font-plex-mono)', '"IBM Plex Mono"', 'monospace'],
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
