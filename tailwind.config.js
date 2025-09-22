/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240 10% 98%)',
        text: 'hsl(240 10% 15%)',
        accent: 'hsl(40 90% 55%)',
        border: 'hsl(240 10% 85%)',
        primary: 'hsl(240 70% 50%)',
        surface: 'hsl(240 10% 100%)',
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
        'sm': '4px',
      },
      spacing: {
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0px 4px 16px hsla(240, 10%, 10%, 0.08)',
      },
      animation: {
        'spin-slow': 'spin 3s linear infinite',
      }
    },
  },
  plugins: [],
}