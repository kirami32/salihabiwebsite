/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#050505',
          900: '#0a0a0a',
          850: '#101010',
          800: '#161616',
          700: '#1f1f1f',
          600: '#2a2a2a',
          500: '#3a3a3a',
        },
        brand: {
          50: '#fff4ec',
          100: '#ffe3d0',
          200: '#ffc4a1',
          300: '#ff9d66',
          400: '#ff7a33',
          500: '#ff6a00',
          600: '#e85c00',
          700: '#bf4a00',
          800: '#963a00',
          900: '#7a3005',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['"Barlow Condensed"', 'Inter', 'sans-serif'],
      },
      backgroundImage: {
        'grid-dark':
          'linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px)',
        'brand-gradient': 'linear-gradient(135deg, #ff6a00 0%, #ff9d66 100%)',
      },
      backgroundSize: {
        grid: '56px 56px',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(255,106,0,.35), 0 18px 45px -18px rgba(255,106,0,.65)',
        card: '0 24px 60px -30px rgba(0,0,0,.75)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        floaty: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(.85)', opacity: '.7' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        floaty: 'floaty 6s ease-in-out infinite',
        pulseRing: 'pulseRing 2s cubic-bezier(.2,.6,.4,1) infinite',
      },
    },
  },
  plugins: [],
};
