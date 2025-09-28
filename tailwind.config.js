/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210, 30%, 6%)',
        accent: 'hsl(140, 60%, 45%)',
        primary: 'hsl(210, 80%, 50%)',
        surface: 'hsl(210, 20%, 12%)',
        muted: 'hsl(210, 10%, 20%)',
        text: {
          primary: 'hsl(0, 0%, 95%)',
          secondary: 'hsl(0, 0%, 70%)',
          muted: 'hsl(0, 0%, 50%)'
        }
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
        'sm': '4px'
      },
      spacing: {
        'lg': '24px',
        'md': '16px',
        'sm': '8px'
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.4)'
      }
    },
  },
  plugins: [],
}