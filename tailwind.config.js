const colors = require('tailwindcss/colors');

// Thème Sentinelle : du bleu nuit (fond) au bleu-gris clair (texte)
const gray = {
    50: '#f1f3fa',
    100: '#e6e9f5',
    200: '#c9cfe3',
    300: '#a5adc7',
    400: '#8b93ad',
    500: '#5e6782',
    600: '#2c3553',
    700: '#18203a',
    800: '#0b1122',
    900: '#070b18',
};

// Accent Sentinelle (bleu pervenche #8fa3d9), remplace le bleu et le cyan d'origine
const accent = {
    50: '#f2f4fb',
    100: '#e1e6f5',
    200: '#c7d0ec',
    300: '#aab8e3',
    400: '#8fa3d9',
    500: '#7088c9',
    600: '#5a70b3',
    700: '#4a5b92',
    800: '#3c4a74',
    900: '#2f3a5a',
};

module.exports = {
    content: [
        './resources/scripts/**/*.{js,ts,tsx}',
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Outfit', 'system-ui', 'sans-serif'],
                header: ['Outfit', 'system-ui', 'sans-serif'],
                mono: ['"JetBrains Mono"', 'monospace'],
            },
            colors: {
                black: '#05080f',
                // "primary" and "neutral" are deprecated, prefer the use of "blue" and "gray"
                // in new code.
                primary: accent,
                blue: accent,
                gray: gray,
                neutral: gray,
                cyan: accent,
            },
            fontSize: {
                '2xs': '0.625rem',
            },
            transitionDuration: {
                250: '250ms',
            },
            borderColor: theme => ({
                default: theme('colors.neutral.400', 'currentColor'),
            }),
        },
    },
    plugins: [
        require('@tailwindcss/line-clamp'),
        require('@tailwindcss/forms')({
            strategy: 'class',
        }),
    ]
};
