import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/cms/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: '#1B2023',
          light: '#272E33',
          muted: '#3A434A',
        },
        fluemark: {
          DEFAULT: '#799FBB',
          steel: '#628299',
          tint: '#F2F6F9',
          mist: '#E6EFF5',
        },
        smoke: {
          DEFAULT: '#E1E0DE',
          light: '#F6F5F4',
          border: '#D5D4D1',
        },
        pure: '#FFFFFF',
      },
      fontFamily: {
        sans: ['var(--font-plus-jakarta)', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        heading: ['var(--font-outfit)', 'var(--font-plus-jakarta)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px -2px rgba(27, 32, 35, 0.06), 0 1px 4px -1px rgba(27, 32, 35, 0.04)',
        elevated: '0 16px 36px -6px rgba(27, 32, 35, 0.12), 0 4px 12px -2px rgba(27, 32, 35, 0.06)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.65s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-up-delayed': 'fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.12s forwards',
      },
    },
  },
  plugins: [],
};

export default config;
