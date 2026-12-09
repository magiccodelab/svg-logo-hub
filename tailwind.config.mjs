/** @type {import('tailwindcss').Config} */
const channel = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        bg: channel('bg'),
        surface: channel('surface'),
        'surface-2': channel('surface-2'),
        'surface-3': channel('surface-3'),
        'text-primary': channel('text-primary'),
        'text-secondary': channel('text-secondary'),
        'text-muted': channel('text-muted'),
        accent: channel('accent'),
        'accent-hover': channel('accent-hover'),
        danger: channel('danger'),
        success: channel('success'),
        warning: channel('warning'),
        'stage-paper': channel('stage-paper'),
        'stage-ink': channel('stage-ink'),
        border: 'var(--border)',
        'border-soft': 'var(--border-soft)',
        'border-strong': 'var(--border-strong)',
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
        '2xl': 'var(--radius-2xl)',
        '3xl': 'var(--radius-3xl)',
        full: 'var(--radius-full)',
      },
      boxShadow: {
        xs: 'var(--shadow-xs)',
        sm: 'var(--shadow-sm)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
        float: 'var(--shadow-float)',
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        mono: ['var(--font-mono)'],
      },
      fontSize: {
        display: ['44px', { lineHeight: '1.08', letterSpacing: '-0.03em' }],
        h1: ['32px', { lineHeight: '1.15', letterSpacing: '-0.022em' }],
        h2: ['24px', { lineHeight: '1.25', letterSpacing: '-0.018em' }],
        h3: ['18px', { lineHeight: '1.35', letterSpacing: '-0.01em' }],
        'body-lg': ['17px', { lineHeight: '1.65', letterSpacing: '0' }],
        body: ['15px', { lineHeight: '1.6', letterSpacing: '0' }],
        'body-sm': ['14px', { lineHeight: '1.55', letterSpacing: '0' }],
        caption: ['12px', { lineHeight: '1.5', letterSpacing: '0.005em' }],
      },
      transitionDuration: {
        fast: '140ms',
        base: '220ms',
        slow: '360ms',
      },
      transitionTimingFunction: {
        DEFAULT: 'cubic-bezier(0.2, 0, 0, 1)',
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      maxWidth: {
        prose: '65ch',
        page: '1320px',
      },
    },
  },
  plugins: [],
};
