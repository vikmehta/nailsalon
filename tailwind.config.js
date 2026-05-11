/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'rich-black': '#0B0B0F',
        'dark-charcoal': '#111111',
        'deep-graphite': '#151515',
        'card-bg': '#141418',
        'soft-pink': '#F5D7E3',
        'lavender': '#E9D5FF',
        'glossy-purple': '#C084FC',
        'bright-purple': '#A855F7',
        'pearl-white': '#F8F4F0',
        'soft-beige': '#F4EDE4',
        'muted-gray': '#A0A0A0',
        'soft-gray': '#8C8C8C',
        'border-subtle': '#1E1E26',
        'border-glow': '#F5D7E340',
      },
      fontFamily: {
        display: ['"Bodoni Moda"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
        accent: ['"Italiana"', 'serif'],
      },
      backgroundImage: {
        'gradient-pink-purple': 'linear-gradient(135deg, #F5D7E3, #C084FC, #E9D5FF)',
        'gradient-dark': 'linear-gradient(180deg, #0B0B0F 0%, #111111 100%)',
        'gradient-card': 'linear-gradient(135deg, rgba(245,215,227,0.05) 0%, rgba(192,132,252,0.05) 100%)',
        'gradient-glow': 'radial-gradient(ellipse at center, rgba(192,132,252,0.15) 0%, transparent 70%)',
        'gradient-hero': 'radial-gradient(ellipse at 30% 50%, rgba(245,215,227,0.08) 0%, transparent 60%), radial-gradient(ellipse at 70% 20%, rgba(192,132,252,0.1) 0%, transparent 50%)',
      },
      animation: {
        'float': 'float 7s ease-in-out infinite',
        'float-slow': 'float 11s ease-in-out infinite',
        'float-reverse': 'floatReverse 8s ease-in-out infinite',
        'shimmer': 'shimmer 3s linear infinite',
        'marquee': 'marquee 30s linear infinite',
        'marquee-reverse': 'marqueeReverse 30s linear infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'spin-slow': 'spin 25s linear infinite',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'orb-1': 'orbMove1 15s ease-in-out infinite',
        'orb-2': 'orbMove2 18s ease-in-out infinite',
        'orb-3': 'orbMove3 13s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-22px) rotate(3deg)' },
        },
        floatReverse: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(22px) rotate(-3deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-300% center' },
          '100%': { backgroundPosition: '300% center' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marqueeReverse: {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        orbMove1: {
          '0%, 100%': { transform: 'translate(0%, 0%) scale(1)' },
          '33%': { transform: 'translate(5%, -8%) scale(1.1)' },
          '66%': { transform: 'translate(-4%, 5%) scale(0.92)' },
        },
        orbMove2: {
          '0%, 100%': { transform: 'translate(0%, 0%) scale(1)' },
          '40%': { transform: 'translate(-6%, 7%) scale(1.08)' },
          '75%': { transform: 'translate(4%, -5%) scale(0.95)' },
        },
        orbMove3: {
          '0%, 100%': { transform: 'translate(0%, 0%) scale(1)' },
          '30%': { transform: 'translate(3%, 6%) scale(1.06)' },
          '70%': { transform: 'translate(-5%, -4%) scale(0.9)' },
        },
      },
      boxShadow: {
        'glow-pink': '0 0 30px rgba(245, 215, 227, 0.2), 0 0 60px rgba(245, 215, 227, 0.1)',
        'glow-purple': '0 0 30px rgba(192, 132, 252, 0.25), 0 0 60px rgba(192, 132, 252, 0.1)',
        'glow-sm': '0 0 15px rgba(192, 132, 252, 0.2)',
        'card': '0 4px 24px rgba(0,0,0,0.4), 0 1px 3px rgba(0,0,0,0.3)',
        'card-hover': '0 8px 40px rgba(0,0,0,0.5), 0 0 20px rgba(192,132,252,0.15)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
    },
  },
  plugins: [],
};
