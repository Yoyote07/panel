import tw from 'twin.macro';
import { createGlobalStyle } from 'styled-components/macro';

export default createGlobalStyle`
    body {
        ${tw`font-sans text-neutral-200`};
        background-color: #070b18 !important;
    }

    /* Fond Sentinelle : taches de couleur floues qui bougent lentement */
    body::before,
    body::after {
        content: '';
        position: fixed;
        border-radius: 50%;
        filter: blur(120px);
        pointer-events: none;
        z-index: -1;
        opacity: 0.28;
        animation: sentinelle-aurora 55s ease-in-out infinite alternate;
    }

    body::before {
        width: 55vw;
        height: 55vw;
        top: -20vw;
        left: -10vw;
        background: #3b4a7a;
    }

    body::after {
        width: 45vw;
        height: 45vw;
        bottom: -18vw;
        right: -8vw;
        background: #2c4f5c;
        animation-duration: 65s;
        animation-delay: -15s;
    }

    @keyframes sentinelle-aurora {
        0% { transform: translate(0, 0) scale(1); }
        50% { transform: translate(8vw, 6vh) scale(1.12); }
        100% { transform: translate(-6vw, -4vh) scale(0.95); }
    }

    @media (prefers-reduced-motion: reduce) {
        body::before,
        body::after {
            animation: none;
        }
    }

    /* Classe partagée : carte en verre dépoli */
    .sentinelle-glass {
        background-color: rgba(17, 24, 45, 0.55) !important;
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 16px;
        box-shadow: none;
        backdrop-filter: blur(16px) saturate(140%);
        -webkit-backdrop-filter: blur(16px) saturate(140%);
    }

    h1, h2, h3, h4, h5, h6 {
        ${tw`font-medium tracking-normal font-header`};
    }

    p {
        ${tw`text-neutral-200 leading-snug font-sans`};
    }

    form {
        ${tw`m-0`};
    }

    textarea, select, input, button, button:focus, button:focus-visible {
        ${tw`outline-none`};
    }

    input[type=number]::-webkit-outer-spin-button,
    input[type=number]::-webkit-inner-spin-button {
        -webkit-appearance: none !important;
        margin: 0;
    }

    input[type=number] {
        -moz-appearance: textfield !important;
    }

    /* Scroll Bar Style */
    ::-webkit-scrollbar {
        background: none;
        width: 16px;
        height: 16px;
    }

    ::-webkit-scrollbar-thumb {
        border: solid 0 rgb(0 0 0 / 0%);
        border-right-width: 4px;
        border-left-width: 4px;
        -webkit-border-radius: 9px 4px;
        -webkit-box-shadow: inset 0 0 0 1px hsl(211, 10%, 53%), inset 0 0 0 4px hsl(209deg 18% 30%);
    }

    ::-webkit-scrollbar-track-piece {
        margin: 4px 0;
    }

    ::-webkit-scrollbar-thumb:horizontal {
        border-right-width: 0;
        border-left-width: 0;
        border-top-width: 4px;
        border-bottom-width: 4px;
        -webkit-border-radius: 4px 9px;
    }

    ::-webkit-scrollbar-corner {
        background: transparent;
    }
`;
