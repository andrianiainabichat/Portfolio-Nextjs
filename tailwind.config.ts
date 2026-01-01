// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        // Couleurs de la navigation
        'nav-black': '#000000',
        'nav-black-scrolled': 'rgba(0, 0, 0, 0.95)',
        'nav-border': '#333333',
        'nav-red': '#ff3333',
        'nav-red-dark': '#cc0000',
        'nav-gray': '#888888',
        'nav-gray-dark': '#1a1a1a',
      },
      fontFamily: {
        'montserrat-black': ['Montserrat', 'sans-serif'],
      },
      animation: {
        'nav-pulse': 'nav-pulse 2s ease-in-out infinite',
        'nav-scan': 'nav-scan 3s linear infinite',
      },
      keyframes: {
        'nav-pulse': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.6', transform: 'scale(1.1)' },
        },
        'nav-scan': {
          '0%': { backgroundPosition: '-100% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      backdropBlur: {
        'nav': '10px',
      },
    },
  },
}