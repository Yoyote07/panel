import React from 'react';
import useSWR from 'swr';
import { Link } from 'react-router-dom';
import http from '@/api/http';
import { Server } from '@/api/server/getServer';
import { ActivityLog, Transformers } from '@definitions/user';

type Entry = ActivityLog & { server: Server };

// Libellés français des événements les plus courants (sinon le nom brut de l'événement)
const LABELS: Record<string, string> = {
    'server:power.start': 'a démarré le serveur',
    'server:power.stop': 'a arrêté le serveur',
    'server:power.restart': 'a redémarré le serveur',
    'server:power.kill': 'a forcé l’arrêt du serveur',
    'server:console.command': 'a lancé une commande',
    'server:file.write': 'a modifié un fichier',
    'server:file.create-directory': 'a créé un dossier',
    'server:file.upload': 'a envoyé un fichier',
    'server:file.uploaded': 'a envoyé un fichier',
    'server:file.delete': 'a supprimé des fichiers',
    'server:file.rename': 'a renommé un fichier',
    'server:file.compress': 'a compressé des fichiers',
    'server:file.decompress': 'a décompressé une archive',
    'server:file.download': 'a téléchargé un fichier',
    'server:file.read': 'a ouvert un fichier',
    'server:backup.start': 'a lancé une sauvegarde',
    'server:backup.complete': 'sauvegarde terminée',
    'server:backup.fail': 'sauvegarde échouée',
    'server:backup.delete': 'a supprimé une sauvegarde',
    'server:backup.restore': 'a restauré une sauvegarde',
    'server:startup.edit': 'a modifié le démarrage',
    'server:startup.image': 'a changé l’image Docker',
    'server:settings.rename': 'a renommé le serveur',
    'server:settings.reinstall': 'a réinstallé le serveur',
    'server:schedule.execute': 'tâche planifiée lancée',
    'server:sftp.write': 'a modifié un fichier (SFTP)',
    'server:sftp.create': 'a créé un fichier (SFTP)',
    'server:sftp.delete': 'a supprimé un fichier (SFTP)',
};

const since = (date: Date) => {
    const rtf = new Intl.RelativeTimeFormat('fr', { numeric: 'auto' });
    const s = (date.getTime() - Date.now()) / 1000;
    if (s > -60) return 'à l’instant';
    if (s > -3600) return rtf.format(Math.round(s / 60), 'minute');
    if (s > -86400) return rtf.format(Math.round(s / 3600), 'hour');
    return rtf.format(Math.round(s / 86400), 'day');
};

// Événements récents de tous les serveurs affichés (même rôle que « Événements importants » de Sentinelle)
export default ({ servers }: { servers: Server[] }) => {
    const { data } = useSWR<Entry[]>(
        ['dashboard-activity', ...servers.map((s) => s.uuid)],
        async () => {
            const lists = await Promise.all(
                servers.map((server) =>
                    http
                        .get(`/api/client/servers/${server.uuid}/activity`, {
                            params: { sort: '-timestamp', per_page: 10, include: ['actor'] },
                        })
                        .then(({ data }) =>
                            (data.data as any[]).map((d) => ({ ...Transformers.toActivityLog(d), server }))
                        )
                        // Un sous-utilisateur sans droit « activité » ne doit pas casser toute la liste
                        .catch(() => [] as Entry[])
                )
            );

            return lists
                .flat()
                .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
                .slice(0, 12);
        },
        { refreshInterval: 30000 }
    );

    return (
        <section className={'sentinelle-glass mt-3 p-4'}>
            <h2 className={'text-base text-neutral-100 font-medium mb-2'}>Activité récente</h2>
            {!data ? (
                <p className={'text-sm text-neutral-400'}>Chargement…</p>
            ) : data.length === 0 ? (
                <p className={'text-sm text-neutral-400'}>Rien à signaler pour le moment.</p>
            ) : (
                <ul>
                    {data.map((entry) => (
                        <li
                            key={`${entry.server.uuid}-${entry.id}`}
                            className={'flex items-center gap-3 py-2 text-sm border-t border-white/5 first:border-0'}
                        >
                            <span className={'h-[7px] w-[7px] rounded-full flex-none bg-[#8fa3d9]'} />
                            <span className={'min-w-0 flex-1 truncate text-neutral-300'}>
                                <Link
                                    to={`/server/${entry.server.id}`}
                                    className={'text-neutral-100 no-underline hover:underline'}
                                >
                                    {entry.server.name}
                                </Link>
                                <span className={'text-neutral-400'}>
                                    {' · '}
                                    {entry.relationships.actor?.username || 'Système'}{' '}
                                </span>
                                {LABELS[entry.event] || entry.event}
                                {typeof entry.properties.command === 'string' && (
                                    <code className={'ml-2 font-mono text-xs text-neutral-400'}>
                                        {entry.properties.command}
                                    </code>
                                )}
                            </span>
                            <span className={'flex-none font-mono text-xs text-neutral-500'}>
                                {since(entry.timestamp)}
                            </span>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
};
