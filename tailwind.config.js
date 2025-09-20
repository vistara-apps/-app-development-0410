/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220 15% 10%)',
        accent: 'hsl(180 70% 50%)',
        primary: 'hsl(220 80% 60%)',
        surface: 'hsl(220 15% 15%)',
        'text-primary': 'hsl(0 0% 95%)',
        'text-secondary': 'hsl(0 0% 75%)',
      },
      borderRadius: {
        'lg': '20px',
        'md': '12px',
        'sm': '6px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(220, 15%, 10%, 0.5)',
        'modal': '0 20px 40px hsla(0, 0%, 0%, 0.4)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
    },
  },
  plugins: [],
}