/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', 
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        muted: 'rgb(var(--color-muted) / <alpha-value>)',
        disabled: 'rgb(var(--color-disabled) / <alpha-value>)',
        'card-secondary': 'rgb(var(--color-card-secondary) / <alpha-value>)',
        'card-primary-secondary': 'rgb(var(--color-card-primary-secondary) / <alpha-value>)',
        'accent-primary': 'rgb(var(--color-accent-primary) / <alpha-value>)',
        'accent-primary-hover': 'rgb(var(--color-accent-primary-hover) / <alpha-value>)',
        'toggle-es': 'rgb(var(--color-toggle-es) / <alpha-value>)',
        'toggle-en': 'rgb(var(--color-toggle-en) / <alpha-value>)',
        'toggle-track-text': 'rgb(var(--color-toggle-track-text) / <alpha-value>)',
        'surface-page': 'rgb(var(--color-surface-page) / <alpha-value>)',
        'surface-card': 'rgb(var(--color-surface-card) / <alpha-value>)',
        'surface-card-primary': 'rgb(var(--color-surface-card-primary) / <alpha-value>)',
        'surface-disabled': 'rgb(var(--color-surface-disabled) / <alpha-value>)',
        'surface-toggle-track': 'rgb(var(--color-surface-toggle-track) / <alpha-value>)',
        'surface-toggle-thumb': 'rgb(var(--color-surface-toggle-thumb) / <alpha-value>)',
      },
      keyframes: {
        "bounce-subtle": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-5px)" },
        },
      },
      animation: {
        "bounce-subtle": "bounce-subtle 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
}