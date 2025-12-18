/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palette claire moderne (inspiration Apple / Samsung)
        bg: '#f3f4f6',            // slate-100
        card: '#ffffff',          // surface cartes
        primary: '#0ea5e9',       // sky-500
        'primary-dark': '#0284c7',
        accent: '#22c55e',        // vert léger pour accents éventuels
        text: '#0f172a',          // slate-900
        muted: '#6b7280',         // slate-500

        // Legacy compatibility aliases
        gold: '#0ea5e9',
        'gold-dark': '#0284c7',
        white: '#FFFFFF'
      },
      fontFamily: {
        'orbitron': ['Orbitron', 'monospace'],  // Titres futuristes
        'poppins': ['Poppins', 'sans-serif'],  // Texte moderne
        'inter': ['Inter', 'sans-serif'],      // Fallback
      },
      animation: {
        // Subtle animations
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'float': 'float 6s ease-in-out infinite'
      },
      keyframes: {
        fadeIn: { 
          '0%': { opacity: '0', transform: 'translateY(20px)' }, 
          '100%': { opacity: '1', transform: 'translateY(0)' } 
        },
        slideUp: { 
          '0%': { transform: 'translateY(30px)', opacity: '0' }, 
          '100%': { transform: 'translateY(0)', opacity: '1' } 
        },
        scaleIn: { 
          '0%': { transform: 'scale(0.9)', opacity: '0' }, 
          '100%': { transform: 'scale(1)', opacity: '1' } 
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        // removed neon/matrix/glow for a cleaner look
      },
      backdropBlur: { 
        xs: '2px',
        'cyber': '10px'
      },
      backgroundImage: {
        'cyber-gradient': 'linear-gradient(135deg, #f9fafb 0%, #e5f3ff 50%, #eef2ff 100%)',
        'neon-gradient': 'linear-gradient(135deg, rgba(14,165,233,0.08), rgba(59,130,246,0.04))',
        'dark-gradient': 'linear-gradient(135deg, #ffffff 0%, #f9fafb 100%)',
      },
      boxShadow: {
        'neon': '0 10px 25px rgba(15,23,42,0.08)',
        'neon-lg': '0 25px 45px rgba(15,23,42,0.10)',
        'cyber': '0 18px 40px rgba(15,23,42,0.12)',
        'glow': '0 0 25px rgba(14,165,233,0.35)'
      }
    },
  },
  plugins: [],
}