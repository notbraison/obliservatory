import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#FAFAF9',
        foreground: '#111827',
        'text-secondary': '#6B7280',
        primary: '#047857',
        accent: '#1E40AF',
        border: '#E5E7EB',
      },
      fontFamily: {
        sans: [
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          '"Noto Sans"',
          'sans-serif',
        ],
        serif: [
          'Georgia',
          '"Playfair Display"',
          'ui-serif',
          'Georgia',
          'serif',
        ],
      },
      typography: {
        DEFAULT: {
          css: {
            color: '#111827',
            lineHeight: '1.8',
            h1: {
              fontSize: '2.25rem',
              fontWeight: '700',
              marginBottom: '1.5rem',
              fontFamily: 'Georgia, serif',
            },
            h2: {
              fontSize: '1.875rem',
              fontWeight: '700',
              marginBottom: '1.25rem',
              fontFamily: 'Georgia, serif',
            },
            p: {
              marginBottom: '1.5rem',
              fontSize: '1.125rem',
              lineHeight: '1.8',
            },
            a: {
              color: '#047857',
              textDecoration: 'underline',
            },
            blockquote: {
              borderLeftColor: '#047857',
              fontStyle: 'italic',
              color: '#6B7280',
            },
          },
        },
      },
      maxWidth: {
        article: '680px',
      },
      spacing: {
        'gutter-mobile': '20px',
        'gutter-desktop': '40px',
      },
    },
  },
  plugins: [],
}

export default config
