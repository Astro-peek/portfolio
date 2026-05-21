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
        brand: {
          50: '#f0f6fc',
          100: '#ddedf8',
          200: '#c0dbf1',
          300: '#93bfe6',
          400: '#609fd7',
          500: '#1e3a5f', // PRD BRAND Color
          600: '#326bb1',
          700: '#27558f',
          800: '#234877',
          900: '#213e63',
          950: '#0b1623',
        },
        accent: {
          DEFAULT: '#2e86ab', // PRD ACCENT Color
          50: '#f2f8fc',
          100: '#e3f1fa',
          200: '#c0e2f3',
          300: '#89caea',
          400: '#4baadc',
          500: '#2e86ab',
          600: '#1f658c',
          700: '#1a5272',
          800: '#194660',
          900: '#193c52',
          950: '#0e2535',
        },
        dark: {
          950: '#030712',
          900: '#0b0f19',
          800: '#111827',
          700: '#1f2937',
          600: '#374151',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'glow-pulse': 'glowPulse 3s infinite alternate',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        glowPulse: {
          '0%': { boxShadow: '0 0 15px -3px rgba(46, 134, 171, 0.4)' },
          '100%': { boxShadow: '0 0 25px 2px rgba(46, 134, 171, 0.7)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
