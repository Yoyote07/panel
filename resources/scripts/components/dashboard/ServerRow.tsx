import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Server } from '@/api/server/getServer';
import getServerResourceUsage, { ServerPowerState, ServerStats } from '@/api/server/getServerResourceUsage';
import { bytesToString, ip, mbToBytes } from '@/lib/formatters';
import Spinner from '@/components/elements/Spinner';

// Couleurs d'état Sentinelle
const STATES: Record<ServerPowerState, { label: string; color: string }> = {
    running: { label: 'En ligne', color: '#6fbfa3' },
    starting: { label: 'Démarrage', color: '#d9b46c' },
    stopping: { label: 'Arrêt en cours', color: '#d9b46c' },
    offline: { label: 'Hors ligne', color: '#e06c75' },
};

// Jauge d'une ressource : valeur, limite (0 = illimitée) et barre de remplissage
const Gauge = ({ label, value, limit, percent }: { label: string; value: string; limit: string; percent: number }) => {
    const alarm = percent >= 90;

    return (
        <div>
            <div className={'flex justify-between text-xs mb-1'}>
                <span className={'text-neutral-400'}>{label}</span>
                <span className={'font-mono'} style={{ color: alarm ? '#e06c75' : '#c9cfe3' }}>
                    {value}
                    <span className={'text-neutral-500'}> / {limit}</span>
                </span>
            </div>
            <div className={'h-1.5 rounded-full overflow-hidden'} style={{ background: 'rgba(255,255,255,0.06)' }}>
                <div
                    className={'h-full rounded-full transition-all duration-500'}
                    style={{ width: `${Math.min(percent, 100)}%`, background: alarm ? '#e06c75' : '#8fa3d9' }}
                />
            </div>
        </div>
    );
};

type Timer = ReturnType<typeof setInterval>;

export default ({ server, className }: { server: Server; className?: string }) => {
    const interval = useRef<Timer>(null) as React.MutableRefObject<Timer>;
    const [isSuspended, setIsSuspended] = useState(server.status === 'suspended');
    const [stats, setStats] = useState<ServerStats | null>(null);

    const getStats = () =>
        getServerResourceUsage(server.uuid)
            .then((data) => setStats(data))
            .catch((error) => console.error(error));

    useEffect(() => {
        setIsSuspended(stats?.isSuspended || server.status === 'suspended');
    }, [stats?.isSuspended, server.status]);

    useEffect(() => {
        // Don't waste a HTTP request if there is nothing important to show to the user because
        // the server is suspended.
        if (isSuspended || server.isNodeUnderMaintenance) return;

        getStats().then(() => {
            interval.current = setInterval(() => getStats(), 30000);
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

    const state = stats && !unavailable ? STATES[stats.status] : null;
    const pct = (used: number, limitMb: number) => (limitMb > 0 ? (used / mbToBytes(limitMb)) * 100 : 0);
    const address = server.allocations
        .filter((alloc) => alloc.isDefault)
        .map((alloc) => `${alloc.alias || ip(alloc.ip)}:${alloc.port}`)
        .join(', ');

    return (
        <Link
            to={`/server/${server.id}`}
            className={`sentinelle-glass sentinelle-card flex flex-col gap-4 p-5 no-underline ${className || ''}`}
        >
            <div className={'flex items-center justify-between gap-3'}>
                <span
                    className={'flex items-center gap-2 text-xs font-medium'}
                    style={{ color: state ? state.color : '#8b93ad' }}
                >
                    <span className={'h-2 w-2 rounded-full'} style={{ background: state ? state.color : '#5e6782' }} />
                    {state ? state.label : unavailable || 'Chargement…'}
                </span>
                <span className={'font-mono text-xs text-neutral-500 truncate'}>{address}</span>
            </div>
            <div className={'min-w-0'}>
                <p className={'text-lg text-neutral-100 font-medium truncate'}>{server.name}</p>
                <p className={'text-sm text-neutral-400 line-clamp-2 min-h-[1.25rem]'}>{server.description}</p>
            </div>
            {stats && !unavailable ? (
                <div className={'flex flex-col gap-3'}>
                    <Gauge
                        label={'Processeur'}
                        value={`${stats.cpuUsagePercent.toFixed(1)} %`}
                        limit={server.limits.cpu > 0 ? `${server.limits.cpu} %` : '∞'}
                        percent={server.limits.cpu > 0 ? (stats.cpuUsagePercent / server.limits.cpu) * 100 : 0}
                    />
                    <Gauge
                        label={'Mémoire'}
                        value={bytesToString(stats.memoryUsageInBytes)}
                        limit={server.limits.memory > 0 ? bytesToString(mbToBytes(server.limits.memory)) : '∞'}
                        percent={pct(stats.memoryUsageInBytes, server.limits.memory)}
                    />
                    <Gauge
                        label={'Disque'}
                        value={bytesToString(stats.diskUsageInBytes)}
                        limit={server.limits.disk > 0 ? bytesToString(mbToBytes(server.limits.disk)) : '∞'}
                        percent={pct(stats.diskUsageInBytes, server.limits.disk)}
                    />
                </div>
            ) : (
                !unavailable && <Spinner size={'small'} />
            )}
        </Link>
    );
};
