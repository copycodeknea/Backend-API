import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
    ],

    darkMode: 'class',
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', ...defaultTheme.fontFamily.sans],
                body: ['Inter', ...defaultTheme.fontFamily.sans],
                manrope: ['Manrope', ...defaultTheme.fontFamily.sans],
                headline: ['Manrope', ...defaultTheme.fontFamily.sans],
                inter: ['Inter', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                primary: { DEFAULT: '#003461', light: '#004b87', dark: '#002244' },
                secondary: { DEFAULT: '#51606f' },
                surface: { DEFAULT: '#f8f9fb', container: '#eef1f5' },
                'on-surface': { DEFAULT: '#1a1c1e' },
                'on-secondary-container': { DEFAULT: '#003461' },
                'secondary-container': { DEFAULT: '#d4e4f6' },
                'primary-container': { DEFAULT: '#d4e4f6' },
                'outline-variant': { DEFAULT: '#c4c7cc' },
            },
        },
    },

    plugins: [forms],
};
