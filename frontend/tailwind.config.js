/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#f4f5fb',
          100: '#e7e9f7',
          200: '#c7cbec',
          300: '#a2a8dd',
          400: '#7b81c9',
          500: '#5c5fb0',
          600: '#494a93',
          700: '#3c3c78',
          800: '#252540',
          900: '#14142b',
          950: '#0a0a18',
        },
        spark: {
          50: '#fff5ec',
          100: '#ffe8d3',
          200: '#ffcda3',
          300: '#ffab68',
          400: '#ff7f2e',
          500: '#fd5c0a',
          600: '#ee4300',
          700: '#c53203',
          800: '#9c290b',
          900: '#7e250d',
        },
        node: {
          50: '#eefbf6',
          100: '#d5f5e8',
          200: '#aeead4',
          300: '#7bd8bc',
          400: '#45bf9d',
          500: '#22a382',
          600: '#158268',
          700: '#136855',
          800: '#125346',
          900: '#11453b',
        },
      },
      fontFamily: {
        display: ['"Clash Display"', '"Space Grotesk"', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'spark-radial': 'radial-gradient(circle at 20% 20%, rgba(253,92,10,0.25), transparent 45%), radial-gradient(circle at 80% 0%, rgba(34,163,130,0.25), transparent 40%), radial-gradient(circle at 50% 100%, rgba(124,110,255,0.2), transparent 45%)',
        'spark-gradient': 'linear-gradient(135deg, #fd5c0a 0%, #ff7f2e 45%, #22a382 100%)',
        'aurora': 'conic-gradient(from 180deg at 50% 50%, #fd5c0a, #7c6eff, #22a382, #fd5c0a)',
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(20, 20, 43, 0.18)',
        'glass-lg': '0 20px 60px -10px rgba(20, 20, 43, 0.35)',
        'glow-spark': '0 0 40px -8px rgba(253, 92, 10, 0.55)',
        'glow-node': '0 0 40px -8px rgba(34, 163, 130, 0.55)',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'float-slower': 'float 12s ease-in-out infinite',
        'gradient-shift': 'gradient-shift 12s ease infinite',
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'spin-slow': 'spin 18s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
