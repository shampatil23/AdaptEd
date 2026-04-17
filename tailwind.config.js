/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            fontFamily: {
                poppins: ['Poppins', 'sans-serif'],
                inter: ['Inter', 'sans-serif'],
            },
            colors: {
                primary: {
                    50: '#f0fdf4',
                    100: '#dcfce7',
                    200: '#bbf7d0',
                    300: '#86efac',
                    400: '#4ade80',
                    500: '#22c55e',
                    600: '#16a34a',
                    700: '#15803d',
                    800: '#166534',
                    900: '#14532d',
                    950: '#052e16',
                },
                accent: {
                    blue: '#3b82f6',
                    yellow: '#f59e0b',
                    red: '#ef4444',
                },
                dark: {
                    bg: '#020617',
                    card: '#0f172a',
                    text: '#e2e8f0',
                    border: '#1e293b',
                    muted: '#334155',
                },
            },
            boxShadow: {
                'green': '0 0 15px rgba(22, 163, 74, 0.3)',
                'green-lg': '0 0 30px rgba(22, 163, 74, 0.4)',
                'glass': '0 8px 32px rgba(0, 0, 0, 0.12)',
                'soft': '0 2px 15px rgba(0, 0, 0, 0.08)',
                'hover': '0 8px 30px rgba(0, 0, 0, 0.15)',
                'ai': '0 0 20px rgba(59, 130, 246, 0.3)',
            },
            animation: {
                'fade-up': 'fadeUp 0.5s ease forwards',
                'slide-in': 'slideIn 0.4s ease forwards',
                'float': 'float 3s ease-in-out infinite',
                'shimmer': 'shimmer 2s linear infinite',
                'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
                'scale-hover': 'scaleHover 0.2s ease',
                'progress-fill': 'progressFill 1s ease forwards',
                'spin-slow': 'spin 3s linear infinite',
                'bounce-soft': 'bounceSoft 2s ease-in-out infinite',
            },
            keyframes: {
                fadeUp: {
                    '0%': { opacity: '0', transform: 'translateY(24px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                slideIn: {
                    '0%': { opacity: '0', transform: 'translateX(-24px)' },
                    '100%': { opacity: '1', transform: 'translateX(0)' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-8px)' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                },
                pulseSoft: {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0.6' },
                },
                progressFill: {
                    '0%': { width: '0%' },
                    '100%': { width: 'var(--progress-width)' },
                },
                bounceSoft: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-4px)' },
                },
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'ai-gradient': 'linear-gradient(135deg, #16a34a, #3b82f6)',
                'hero-mesh': 'radial-gradient(at 40% 20%, #dcfce7 0px, transparent 50%), radial-gradient(at 80% 0%, #dbeafe 0px, transparent 50%), radial-gradient(at 0% 50%, #f0fdf4 0px, transparent 50%)',
            },
        },
    },
    plugins: [],
}
