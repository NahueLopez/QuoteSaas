/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    50: '#eef2ff',
                    100: '#e0e7ff',
                    200: '#c7d2fe',
                    300: '#a5b4fc',
                    400: '#818cf8',
                    500: '#6366f1',
                    600: '#4f46e5',
                    700: '#4338ca',
                    800: '#3730a3',
                    900: '#312e81',
                    950: '#1e1b4b',
                },
                surface: {
                    DEFAULT: '#0f1117',
                    card: '#1a1d2e',
                    hover: '#252940',
                },
                border: '#2e3348',
                text: {
                    primary: '#f1f5f9', // slate-100
                    secondary: '#94a3b8', // slate-400
                },
                accent: '#818cf8', // indigo-400
                success: '#34d399', // emerald-400
                danger: '#f87171', // red-400
            }
        },
    },
    plugins: [],
}
