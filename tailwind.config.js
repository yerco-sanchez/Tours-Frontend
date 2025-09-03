// tailwind.config.js

const colors = require('tailwindcss/colors')

module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta estándar con emerald-600 como primary
        primary: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669', // Color primario principal
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
        },
        // Colores de fondo estándar
        background: {
          primary: '#ffffff',    // Fondo principal blanco
          secondary: '#f8fafc',  // Fondo secundario gris muy claro
          input: '#ffffff',      // Fondo de inputs blanco
        },
        // Colores de texto estándar
        text: {
          primary: '#1f2937',    // Texto principal negro/gris oscuro
          secondary: '#6b7280',  // Texto secundario gris
          input: '#1f2937',      // Texto de inputs negro
        }
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #059669 0%, #047857 100%)',
      }
    },
  },
  plugins: [],
}