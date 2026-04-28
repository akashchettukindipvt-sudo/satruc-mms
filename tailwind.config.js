/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1E40AF', // Professional Blue
          light: '#3B82F6',
          dark: '#1E3A8A',
        },
        neutral: {
          gray: '#6B7280',
          light: '#F3F4F6',
          dark: '#374151',
        },
        success: '#10B981', // Success Green
        warning: '#F59E0B', // Amber
        danger: '#EF4444', // Red
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
