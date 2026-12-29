/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#050508',
        surface: '#0b0b10',
        panel: '#101018',
        ink: '#f8f8fc',
        muted: '#9898a8',
        dim: '#68687a',
        line: 'rgba(255, 255, 255, 0.08)',
        brand: '#6d4aff',
        'brand-hover': '#7f5fff',
        'brand-soft': '#9a85ff',
        emerald: '#34d399',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        card: '0 24px 80px rgba(0, 0, 0, 0.55)',
        glow: '0 0 0 1px rgba(139, 108, 255, 0.4), 0 10px 34px rgba(109, 74, 255, 0.42)',
      },
    },
  },
  plugins: [],
}
