/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        canvas: '#f8fafc',
        ink: '#0f172a',
        brand: {
          DEFAULT: '#4f46e5',
          dark: '#4338ca',
        },
        amberAccent: '#d97706',
      },
    },
  },
  plugins: [],
};
