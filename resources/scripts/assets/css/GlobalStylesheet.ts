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

    /* Barre du haut Sentinelle : flottante, en verre */
    .sentinelle-topbar {
        position: sticky;
        top: 8px;
        z-index: 40;
        display: flex;
        align-items: center;
        gap: 12px;
        width: calc(100% - 16px);
        max-width: 1700px;
        margin: 8px auto 14px;
        padding: 6px 8px;
        background: rgba(17, 24, 45, 0.7);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 16px;
        backdrop-filter: blur(16px) saturate(140%);
        -webkit-backdrop-filter: blur(16px) saturate(140%);
    }

    .sentinelle-brand {
        display: flex;
        align-items: center;
        gap: 10px;
        flex-shrink: 0;
        font-size: 16px;
        font-weight: 600;
        color: #e6e9f5;
        text-decoration: none;
    }

    .sentinelle-logo {
        display: grid;
        place-items: center;
        flex: none;
        width: 30px;
        height: 30px;
        border-radius: 9px;
        font-size: 13px;
        color: #8fa3d9;
        background: rgba(143, 163, 217, 0.15);
        border: 1px solid rgba(143, 163, 217, 0.35);
    }

    .sentinelle-links {
        display: flex;
        align-items: center;
        gap: 4px;
        flex: 1;
        min-width: 0;
        overflow-x: auto;
    }

    .sentinelle-nav {
        display: flex;
        align-items: center;
        gap: 8px;
        height: 34px;
        padding: 0 11px;
        flex-shrink: 0;
        border-radius: 9px;
        font-size: 14px;
        color: #8b93ad;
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
            box-shadow: inset 0 -2px 0 #8fa3d9;
        }
    }

    @media (max-width: 767px) {
        .sentinelle-label {
            display: none;
        }
    }

    .sentinelle-user {
        display: flex;
        align-items: center;
        gap: 10px;
        flex-shrink: 0;
        padding: 2px 10px 2px 2px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.08);
        color: #e6e9f5;
        transition: background-color 0.2s, border-color 0.2s;

        &:hover {
            background: rgba(224, 108, 117, 0.1);
            border-color: rgba(224, 108, 117, 0.35);
        }
    }

    .sentinelle-avatar {
        display: grid;
        place-items: center;
        flex-shrink: 0;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        font-size: 12px;
        font-weight: 500;
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(255, 255, 255, 0.08);
    }

    /* En-tête de page : titre, sous-titre et pastille d'état */
    .sentinelle-top {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 10px 14px;
        margin-bottom: 12px;
    }

    .sentinelle-h1 {
        margin: 0;
        font-size: 22px;
        line-height: 1.2;
        font-weight: 600;
        color: #e6e9f5;
    }

    .sentinelle-sub {
        font-size: 13px;
        color: #8b93ad;
    }

    .sentinelle-pill {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 4px 11px;
        border-radius: 999px;
        font-size: 12.5px;
        color: #6fbfa3;
        border: 1px solid rgba(111, 191, 163, 0.35);
        background: rgba(111, 191, 163, 0.1);

        & > b {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: currentColor;
            box-shadow: 0 0 0 4px rgba(111, 191, 163, 0.15);
        }

        &.bad {
            color: #e06c75;
            border-color: rgba(224, 108, 117, 0.4);
            background: rgba(224, 108, 117, 0.1);

            & > b {
                box-shadow: 0 0 0 4px rgba(224, 108, 117, 0.18);
            }
        }

        &.wait {
            color: #d9b46c;
            border-color: rgba(217, 180, 108, 0.4);
            background: rgba(217, 180, 108, 0.1);

            & > b {
                box-shadow: 0 0 0 4px rgba(217, 180, 108, 0.15);
            }
        }

        &.off {
            color: #8b93ad;
            border-color: rgba(255, 255, 255, 0.12);
            background: rgba(255, 255, 255, 0.04);

            & > b {
                box-shadow: none;
            }
        }
    }

    .sentinelle-search {
        width: 240px;
        max-width: 100%;
        padding: 6px 12px;
        border-radius: 10px;
        border: 1px solid rgba(255, 255, 255, 0.08);
        background: rgba(17, 24, 45, 0.55);
        color: #e6e9f5;
        font-size: 14px;

        &:focus {
            border-color: rgba(143, 163, 217, 0.5);
        }
    }

    .sentinelle-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(min(260px, 100%), 1fr));
        gap: 10px;
    }

    /* Onglets en pastilles (pages d'un serveur et du compte) */
    .sentinelle-tabs {
        display: flex;
        gap: 2px;
        margin-bottom: 12px;
        padding: 4px;
        overflow-x: auto;
        background: rgba(17, 24, 45, 0.55);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 14px;
        backdrop-filter: blur(16px) saturate(140%);
        -webkit-backdrop-filter: blur(16px) saturate(140%);

        & > .sentinelle-nav {
            height: 30px;
            font-size: 13.5px;
        }
    }

    /* Carte d'un serveur (vue d'ensemble) */
    .sentinelle-server-card {
        display: block;
        padding: 12px 14px;
        border-radius: 14px;
        background: rgba(17, 24, 45, 0.55);
        border: 1px solid rgba(255, 255, 255, 0.08);
        backdrop-filter: blur(16px) saturate(140%);
        -webkit-backdrop-filter: blur(16px) saturate(140%);
        text-decoration: none;
        transition: transform 0.25s ease, border-color 0.25s ease;

        &:hover {
            transform: translateY(-2px);
            border-color: rgba(143, 163, 217, 0.4);
        }

        &.is-down {
            border-color: rgba(224, 108, 117, 0.4);
        }

        &.is-off {
            opacity: 0.7;
        }
    }

    .sentinelle-card-avatar {
        display: grid;
        place-items: center;
        flex-shrink: 0;
        width: 32px;
        height: 32px;
        border-radius: 9px;
        font-weight: 500;
        color: #e6e9f5;
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.08);
    }

    /* Classe partagée : carte en verre dépoli */
    .sentinelle-glass {
        background-color: rgba(17, 24, 45, 0.55) !important;
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 14px;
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
