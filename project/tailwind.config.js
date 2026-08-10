/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#7C3AED",
          50: "#F5F3FF",
          100: "#EDE9FE",
          200: "#DDD6FE",
          300: "#C4B5FD",
          400: "#A78BFA",
          500: "#8B5CF6",
          600: "#7C3AED",
          700: "#6D28D9",
          800: "#5B21B6",
          900: "#4C1D95",
        },
        secondary: {
          DEFAULT: "#A78BFA",
          400: "#C4B5FD",
          500: "#A78BFA",
          600: "#8B5CF6",
        },
        accent: {
          pink: {
            DEFAULT: "#FF8DAA",
            400: "#FFB3C6",
            500: "#FF8DAA",
            600: "#F76E91",
          },
          mint: {
            DEFAULT: "#34D399",
            400: "#6EE7B7",
            500: "#34D399",
            600: "#10B981",
          },
        },
        background: {
          DEFAULT: "#FAFAFC",
          dark: "#0B0614",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          dark: "#16101F",
        },
        text: {
          DEFAULT: "#111827",
          dark: "#F4F1FA",
        },
        muted: {
          DEFAULT: "#6B7280",
          dark: "#A89DC4",
        },
        border: {
          DEFAULT: "#F3F4F6",
          dark: "#2A2138",
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: "0 2px 8px rgba(17, 24, 39, 0.04)",
        card: "0 4px 24px rgba(124, 58, 237, 0.06)",
        glow: "0 8px 32px rgba(124, 58, 237, 0.12)",
      },
      borderRadius: {
        xl: "0.875rem",
        '2xl': "1.25rem",
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
