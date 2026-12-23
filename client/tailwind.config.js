/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        navy: {
          primary: '#0F172A',
          card: '#1E293B',
          darker: '#090E1A',
          border: '#334155',
        },
        purple: {
          primary: '#8B5CF6',
          light: '#A78BFA',
          hover: '#7C3AED',
        },
        slateHeading: '#F8FAFC',
        slateText: '#94A3B8',
        success: '#10B981',
      },
      keyframes: {
        'toast-in': {
          '0%': { opacity: '0', transform: 'translate(-50%, 16px) scale(0.96)' },
          '100%': { opacity: '1', transform: 'translate(-50%, 0) scale(1)' },
        },
      },
      animation: {
        'toast-in': 'toast-in 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
