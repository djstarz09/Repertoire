/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: { fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui'] }, boxShadow: { glow: '0 0 60px rgba(59,130,246,.16)', card: '0 12px 40px rgba(2,6,23,.22)' }, colors: { brand: { 300: '#93c5fd', 400: '#60a5fa', 500: '#3b82f6', 600: '#2563eb' } } } },
  plugins: []
}
