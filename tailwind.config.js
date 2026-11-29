import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    container: { center: true, padding: { DEFAULT: '1.25rem', lg: '2rem' }, screens: { '2xl': '1240px' } },
    extend: {
      colors: {
        navy: { 950: '#070C16', 900: '#0B1220', 800: '#14243B', 700: '#1C3150', 600: '#27406A' },
        brand: { DEFAULT: '#3B82F6', 600: '#2563EB', 700: '#1D4ED8', 50: '#EFF6FF', 100: '#DBEAFE' },
        cyan: { DEFAULT: '#22D3EE', 300: '#67E8F9', 400: '#22D3EE', 500: '#06B6D4' },
        ink: { DEFAULT: '#111827', muted: '#64748B' },
        surface: '#F5F7FA',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'ui-sans-serif', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(16,24,40,0.04), 0 1px 3px rgba(16,24,40,0.06)',
        'card-hover': '0 12px 32px -12px rgba(11,18,32,0.18)',
        glow: '0 0 0 1px rgba(59,130,246,0.25), 0 8px 30px -8px rgba(59,130,246,0.45)',
      },
      borderRadius: { xl: '0.875rem', '2xl': '1.125rem' },
      maxWidth: { prose: '68ch' },
    },
  },
  plugins: [typography],
};
