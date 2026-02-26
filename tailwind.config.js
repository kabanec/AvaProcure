/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    colors: {
      white: '#ffffff',
      transparent: 'transparent',
      gray: {
        50: '#f9fafb',
        100: '#f3f4f6',
        200: '#e5e7eb',
        300: '#d1d5db',
        400: '#9ca3af',
        500: '#6b7280',
        600: '#4b5563',
        700: '#374151',
        800: '#1f2937',
        900: '#111827',
      },
      avalara: {
        50: '#f0faf7',
        100: '#dbf3ee',
        200: '#b7e7dd',
        300: '#7dd6c7',
        400: '#42c4b0',
        500: '#24ad98',
        600: '#18906f',
        700: '#0C8B6E',
        800: '#0a6f59',
        900: '#085c4c',
      },
      emerald: {
        50: '#f0fdf4',
        100: '#dcfce7',
        200: '#bbf7d0',
        500: '#10b981',
        600: '#059669',
        800: '#065f46',
      },
      amber: {
        50: '#fffbeb',
        100: '#fef3c7',
        200: '#fde68a',
        500: '#f59e0b',
        600: '#d97706',
        800: '#92400e',
        900: '#78350f',
      },
      red: {
        50: '#fef2f2',
        100: '#fee2e2',
        200: '#fecaca',
        500: '#ef4444',
        600: '#dc2626',
        800: '#991b1b',
      },
      blue: {
        500: '#3b82f6',
      },
      sidebar: '#1F2937',
    },
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
}
