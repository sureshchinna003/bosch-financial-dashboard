/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brandGreen: '#0E3E2B', 
        bgLight: '#FAF9F5',    
      }
    },
  },
  plugins: [],
}