/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0A0D13',
          50: '#F5F6F8',
          900: '#0A0D13',
        },
        surface: '#12161F',
        raised: '#171C28',
        line: '#242B39',
        muted: '#8792A6',
        parchment: '#ECEFF4',
        gold: {
          DEFAULT: '#E5AE3E',
          soft: '#3A3320',
        },
        cyan: {
          DEFAULT: '#5FE6D3',
          soft: '#123531',
        },
        violet: {
          DEFAULT: '#A78BFA',
          soft: '#2A2340',
        },
        risk: {
          critical: '#F0525C',
          high: '#F0954A',
          medium: '#E5AE3E',
        },
        success: '#4ED8A0',
      },
      fontFamily: {
        display: ['"Fraunces"', 'ui-serif', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 0 rgba(255,255,255,0.03), 0 8px 24px rgba(0,0,0,0.35)',
      },
      keyframes: {
        pulseDot: {
          '0%, 100%': { opacity: 1, transform: 'scale(1)' },
          '50%': { opacity: 0.4, transform: 'scale(0.85)' },
        },
        drawLine: {
          from: { strokeDashoffset: 1000 },
          to: { strokeDashoffset: 0 },
        },
        fadeUp: {
          from: { opacity: 0, transform: 'translateY(10px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        drift: {
          '0%, 100%': { transform: 'translate(0,0)' },
          '50%': { transform: 'translate(6px,-6px)' },
        },
      },
      animation: {
        pulseDot: 'pulseDot 2.2s ease-in-out infinite',
        drawLine: 'drawLine 2.4s ease-out forwards',
        fadeUp: 'fadeUp 0.6s ease-out both',
        drift: 'drift 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
