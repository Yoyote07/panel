import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Server } from '@/api/server/getServer';
import getServerResourceUsage, { ServerPowerState, ServerStats } from '@/api/server/getServerResourceUsage';
import { bytesToString } from '@/lib/formatters';

// États d'une carte, avec leurs couleurs Sentinelle (up = vert d'eau, down = rouge, wait = ambre)
export type CardState = 'up' | 'down' | 'wait' | 'off';

const POWER: Record<ServerPowerState, { key: CardState; label: string }> = {
    running: { key: 'up', label: 'En ligne' },
    starting: { key: 'wait', label: 'Démarrage' },
    stopping: { key: 'wait', label: 'Arrêt en cours' },
    offline: { key: 'down', label: 'Hors ligne' },
};

export const STATE_COLORS: Record<CardState, string> = {
    up: '#6fbfa3',
    down: '#e06c75',
    wait: '#d9b46c',
    off: '#8b93ad',
};

type Timer = ReturnType<typeof setInterval>;

// Petit graphique de l'historique du processeur (relevé côté navigateur)
const Sparkline = ({ points, color }: { points: number[]; color: string }) => {
    const max = Math.max(10, ...points);
    const xy = points.map((v, i) => `${(i / Math.max(points.length - 1, 1)) * 100},${38 - (v / max) * 34}`);
    const line = xy.length > 1 ? xy.join(' ') : '0,38 100,38';

    return (
        <svg viewBox={'0 0 100 40'} preserveAspectRatio={'none'} className={'w-full h-12 mt-3'}>
            <polygon points={`0,40 ${line} 100,40`} fill={color} opacity={0.12} />
            <polyline
                points={line}
                fill={'none'}
                stroke={color}
                strokeWidth={1.5}
                vectorEffect={'non-scaling-stroke'}
            />
        </svg>
    );
};

export default ({
    server,
    onState,
}: {
    server: Server;
    onState?: (uuid: string, state: CardState, stats: ServerStats | null) => void;
}) => {
    const [history, setHistory] = useState<number[]>([]);
    const interval = useRef<Timer>(null) as React.MutableRefObject<Timer>;
    const [isSuspended, setIsSuspended] = useState(server.status === 'suspended');
    const [stats, setStats] = useState<ServerStats | null>(null);

    const getStats = () =>
        getServerResourceUsage(server.uuid)
            .then((data) => {
                setStats(data);
                setHistory((h) => [...h, data.cpuUsagePercent].slice(-30));
            })
            .catch((error) => console.error(error));

    useEffect(() => {
        setIsSuspended(stats?.isSuspended || server.status === 'suspended');
    }, [stats?.isSuspended, server.status]);

    useEffect(() => {
        // Don't waste a HTTP request if there is nothing important to show to the user because
        // the server is suspended.
        if (isSuspended || server.isNodeUnderMaintenance) return;

        getStats().then(() => {
            interval.current = setInterval(() => getStats(), 10000);
        });

        return () => {
            interval.current && clearInterval(interval.current);
        };
    }, [isSuspended, server.isNodeUnderMaintenance]);

    const unavailable = isSuspended
        ? server.status === 'suspended'
            ? 'Suspendu'
            : 'Erreur de connexion'
        : server.isNodeUnderMaintenance
        ? 'Maintenance'
        : server.isTransferring
        ? 'Transfert en cours'
        : server.status === 'installing'
        ? 'Installation'
        : server.status === 'restoring_backup'
        ? 'Restauration'
        : server.status
        ? 'Indisponible'
        : null;

    const power = stats && !unavailable ? POWER[stats.status] : null;
    const state: CardState = power ? power.key : 'off';
    const label = power ? power.label : unavailable || 'Chargement…';

    useEffect(() => {
        if (onState && (power || unavailable)) onState(server.uuid, state, stats);
    }, [state, !!unavailable, stats]);

    return (
        <Link to={`/server/${server.id}`} className={`sentinelle-server-card is-${state}`}>
            <div className={'flex items-center gap-3'}>
                <div className={'sentinelle-card-avatar'}>{server.name.charAt(0).toUpperCase()}</div>
                <div className={'min-w-0'}>
                    <p className={'text-base font-medium text-neutral-100 truncate'}>{server.name}</p>
                    <p className={'flex items-center gap-1.5 text-xs text-neutral-400'}>
                        <span
                            className={'h-[7px] w-[7px] rounded-full flex-none'}
                            style={{ background: STATE_COLORS[state] }}
                        />
                        {label}
                    </p>
                </div>
                {power && power.key !== 'down' && stats && (
                    <div className={'ml-auto text-right font-mono whitespace-nowrap flex-none'}>
                        <p className={'text-[15px] text-neutral-100'}>{stats.cpuUsagePercent.toFixed(1)} %</p>
                        <p className={'text-[11.5px] text-neutral-400'}>{bytesToString(stats.memoryUsageInBytes)}</p>
                    </div>
                )}
            </div>
            <Sparkline points={history} color={STATE_COLORS[state]} />
            {!!server.description && (
                <p className={'mt-2 text-sm text-neutral-400 line-clamp-1'}>{server.description}</p>
            )}
        </Link>
    );
};
