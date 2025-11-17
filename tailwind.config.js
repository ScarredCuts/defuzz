/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: {
          dark: '#0a0e27',
          deeper: '#0f1437',
        },
        accent: {
          cyan: '#00f3ff',
          'cyan-light': '#00d9ff',
          purple: '#c000ff',
          'purple-light': '#9d4edd',
        },
        text: {
          primary: '#f5f5f5',
          muted: '#a0a0a0',
        }
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'glow-cyan': 'glowCyan 2s ease-in-out infinite alternate',
        'glow-purple': 'glowPurple 2s ease-in-out infinite alternate',
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        glowCyan: {
          '0%': { boxShadow: '0 0 20px rgba(0, 243, 255, 0.5)' },
          '100%': { boxShadow: '0 0 30px rgba(0, 243, 255, 0.8)' },
        },
        glowPurple: {
          '0%': { boxShadow: '0 0 20px rgba(192, 0, 255, 0.5)' },
          '100%': { boxShadow: '0 0 30px rgba(192, 0, 255, 0.8)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        }
      },
      boxShadow: {
        'glass-cyan': '0 8px 32px rgba(0, 243, 255, 0.2)',
        'glass-purple': '0 8px 32px rgba(192, 0, 255, 0.2)',
        'neon-cyan': '0 0 20px rgba(0, 243, 255, 0.5)',
        'neon-purple': '0 0 20px rgba(192, 0, 255, 0.5)',
      }
    },
  },
  plugins: [],
}