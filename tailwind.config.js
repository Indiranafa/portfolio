/**
 * tailwind.config.js
 * Custom Tailwind CSS configuration for portfolio
 */
module.exports = {
  darkMode: 'class',
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6366f1', // Indigo-500
          dark: '#7c3aed',    // Violet-600
          blue: '#3b82f6',    // Blue-500
          purple: '#a78bfa',  // Purple-400
          pink: '#ec4899',    // Pink-500
        },
        accent: {
          DEFAULT: '#a78bfa', // Purple-400
          blue: '#60a5fa',    // Blue-400
          pink: '#f472b6',    // Pink-400
        },
        background: {
          DEFAULT: '#0a0a0a',
          light: '#171717',
          gradient1: '#232526',
          gradient2: '#414345',
        },
        card: '#18181b',
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'Arial', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
      borderRadius: {
        xl: '1.25rem',
      },
      boxShadow: {
        card: '0 4px 24px 0 rgba(80, 70, 229, 0.10)',
        pop: '0 8px 32px 0 rgba(99,102,241,0.25), 0 1.5px 8px 0 rgba(167,139,250,0.15)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-to-b': 'linear-gradient(to bottom, var(--tw-gradient-stops))',
        'gradient-tiktok': 'linear-gradient(90deg, #6366f1 0%, #a78bfa 50%, #3b82f6 100%)',
        'gradient-tiktok2': 'linear-gradient(135deg, #a78bfa 0%, #6366f1 100%)',
        'gradient-tiktok3': 'linear-gradient(120deg, #6366f1 0%, #ec4899 100%)',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')],
};
