/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // High-Tech Color Palette
        bg: '#0A0F1C',           // Noir bleuté profond
        card: '#101828',         // Gris acier sombre
        primary: '#00CFFF',      // Bleu néon clair
        'primary-dark': '#007F99', // Bleu pétrole
        accent: '#6BFFE3',       // Cyan luminescent
        text: '#E4E8F0',         // Gris très clair
        muted: '#8A93A6',        // Gris bleuté doux
        
        // Legacy colors for compatibility
        gold: '#6BFFE3',         // Cyan pour remplacer l'or
        'gold-dark': '#00CFFF',  // Bleu néon pour remplacer l'or foncé
        white: '#FFFFFF',
      },
      fontFamily: {
        'orbitron': ['Orbitron', 'monospace'],  // Titres futuristes
        'poppins': ['Poppins', 'sans-serif'],  // Texte moderne
        'inter': ['Inter', 'sans-serif'],      // Fallback
      },
      animation: {
        // Animations High-Tech
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'neon-pulse': 'neonPulse 2s ease-in-out infinite alternate',
        'glow-slow': 'glowSlow 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'matrix': 'matrix 20s linear infinite',
        'cyber-glow': 'cyberGlow 1.5s ease-in-out infinite alternate',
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
        neonPulse: { 
          '0%': { 
            boxShadow: '0 0 5px #00CFFF, 0 0 10px #00CFFF, 0 0 15px #00CFFF',
            textShadow: '0 0 5px #00CFFF'
          }, 
          '100%': { 
            boxShadow: '0 0 10px #00CFFF, 0 0 20px #00CFFF, 0 0 30px #00CFFF',
            textShadow: '0 0 10px #00CFFF'
          } 
        },
        glowSlow: {
          '0%, 100%': { 
            boxShadow: '0 0 20px rgba(0, 207, 255, 0.3)',
            borderColor: '#00CFFF'
          },
          '50%': { 
            boxShadow: '0 0 30px rgba(0, 207, 255, 0.6)',
            borderColor: '#6BFFE3'
          }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        matrix: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' }
        },
        cyberGlow: {
          '0%': { 
            boxShadow: '0 0 5px #6BFFE3, inset 0 0 5px #6BFFE3',
            borderColor: '#6BFFE3'
          },
          '100%': { 
            boxShadow: '0 0 20px #6BFFE3, inset 0 0 20px #6BFFE3',
            borderColor: '#00CFFF'
          }
        }
      },
      backdropBlur: { 
        xs: '2px',
        'cyber': '10px'
      },
      backgroundImage: {
        'cyber-gradient': 'linear-gradient(135deg, #00CFFF 0%, #007F99 100%)',
        'neon-gradient': 'linear-gradient(45deg, #00CFFF, #6BFFE3, #00CFFF)',
        'dark-gradient': 'linear-gradient(135deg, #0A0F1C 0%, #101828 100%)',
      },
      boxShadow: {
        'neon': '0 0 20px rgba(0, 207, 255, 0.5)',
        'neon-lg': '0 0 30px rgba(0, 207, 255, 0.7)',
        'cyber': '0 0 15px rgba(107, 255, 227, 0.4)',
        'glow': '0 0 25px rgba(0, 207, 255, 0.3)',
      }
    },
  },
  plugins: [],
}