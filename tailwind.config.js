/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Deep harbour navy — the dark surface the whole site is anchored on.
        harbor: {
          DEFAULT: '#0B1D2E',
          950: '#06121E',
          900: '#0B1D2E',
          800: '#12293E',
          700: '#1B3A55',
          600: '#2A5476',
        },
        // Warm copper — the single accent. Keys, seals, signatures.
        copper: {
          100: '#FBEFE6',
          200: '#F4DAC6',
          300: '#E8B795',
          400: '#D89262',
          500: '#C2703D',
          600: '#A05A30',
          700: '#7C4525',
        },
        // Warm paper, so the light sections never read as clinical white.
        paper: {
          DEFAULT: '#F7F5F0',
          100: '#FCFBF8',
          200: '#EFEBE2',
          300: '#E0DACE',
        },
        body: {
          DEFAULT: '#28313B',
          muted: '#586674',
          faint: '#8A96A3',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'ui-serif', 'Georgia', 'serif'],
      },
      fontSize: {
        'display-sm': ['clamp(2rem, 5vw, 2.75rem)', { lineHeight: '1.1', letterSpacing: '-0.018em' }],
        display: ['clamp(2.5rem, 6vw, 4rem)', { lineHeight: '1.05', letterSpacing: '-0.022em' }],
      },
      maxWidth: {
        content: '1200px',
        prose: '66ch',
      },
      boxShadow: {
        card: '0 1px 2px rgba(11, 29, 46, 0.04), 0 8px 24px -12px rgba(11, 29, 46, 0.14)',
        'card-hover': '0 2px 4px rgba(11, 29, 46, 0.06), 0 18px 40px -16px rgba(11, 29, 46, 0.24)',
        frame: '0 40px 80px -40px rgba(6, 18, 30, 0.7)',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(18px)' },
          to: { opacity: '1', transform: 'none' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.6s ease-out both',
      },
    },
  },
  plugins: [],
}
