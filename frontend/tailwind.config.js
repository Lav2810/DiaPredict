/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        health: {
          dark: '#0F172A',
          blue: '#2563EB',
          softBlue: '#EFF6FF',
          teal: '#0F766E',
          success: '#16A34A',
          warning: '#F59E0B',
          danger: '#DC2626',
          bg: '#F8FAFC',
          textPrimary: '#0F172A',
          textSecondary: '#64748B',
          textMuted: '#94A3B8',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      borderRadius: {
        'card': '14px',
      }
    },
  },
  plugins: [],
}
