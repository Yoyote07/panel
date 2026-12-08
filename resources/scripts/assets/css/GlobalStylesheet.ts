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

    /* Barre latérale Sentinelle (en haut de page sur mobile, fixe à gauche sur grand écran) */
    .sentinelle-sidebar {
        display: flex;
        flex-direction: column;
        margin: 12px;
        padding: 14px;
        background-color: rgba(17, 24, 45, 0.7);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 16px;
        backdrop-filter: blur(16px) saturate(140%);
        -webkit-backdrop-filter: blur(16px) saturate(140%);
    }

    @media (min-width: 1024px) {
        .sentinelle-sidebar {
            position: fixed;
            top: 0;
            bottom: 0;
            left: 0;
            z-index: 40;
            width: 260px;
            overflow-y: auto;
        }

        body.sentinelle-shell #app {
            padding-left: 284px;
        }
    }

    .sentinelle-brand {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 2px 4px 16px;
        font-size: 18px;
        font-weight: 600;
        color: #e6e9f5;
        text-decoration: none;
    }

    .sentinelle-logo {
        display: grid;
        place-items: center;
        flex: none;
        width: 36px;
        height: 36px;
        border-radius: 11px;
        font-size: 15px;
        color: #8fa3d9;
        background: rgba(143, 163, 217, 0.15);
        border: 1px solid rgba(143, 163, 217, 0.35);
    }

    .sentinelle-links {
        display: flex;
        flex-wrap: wrap;
        gap: 2px;
        flex: 1;
    }

    @media (min-width: 1024px) {
        .sentinelle-links {
            flex-direction: column;
            flex-wrap: nowrap;
        }
    }

    .sentinelle-nav {
        display: flex;
        align-items: center;
        gap: 10px;
        height: 40px;
        padding: 0 12px;
        border-radius: 11px;
        font-size: 14.5px;
        color: #8b93ad;
        text-align: left;
        text-decoration: none;
        white-space: nowrap;
        transition: background-color 0.2s, color 0.2s;

        &:hover {
            background: rgba(255, 255, 255, 0.05);
            color: #e6e9f5;
        }

        &.on {
            background: rgba(143, 163, 217, 0.15);
            color: #e6e9f5;
            box-shadow: inset 3px 0 0 #8fa3d9;
        }
    }

    .sentinelle-section {
        flex-basis: 100%;
        margin: 16px 12px 4px;
        font-size: 11px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: #5e6782;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .sentinelle-user {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-top: 14px;
        padding: 8px 10px;
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 12px;

        & > button {
            padding: 6px;
            color: #8b93ad;
            transition: color 0.2s;

            &:hover {
                color: #e06c75;
            }
        }
    }

    .sentinelle-card {
        transition: border-color 0.2s, transform 0.2s;

        &:hover {
            border-color: rgba(143, 163, 217, 0.4);
            transform: translateY(-2px);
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
