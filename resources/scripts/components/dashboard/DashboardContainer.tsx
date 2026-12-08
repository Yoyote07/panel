import React, { useEffect, useState } from 'react';
import { Server } from '@/api/server/getServer';
import getServers from '@/api/getServers';
import ServerRow, { CardState } from '@/components/dashboard/ServerRow';
import RecentActivity from '@/components/dashboard/RecentActivity';
import { ServerStats } from '@/api/server/getServerResourceUsage';
import { bytesToString } from '@/lib/formatters';
import Spinner from '@/components/elements/Spinner';
import PageContentBlock from '@/components/elements/PageContentBlock';
import useFlash from '@/plugins/useFlash';
import { useStoreState } from 'easy-peasy';
import { usePersistedState } from '@/plugins/usePersistedState';
import Switch from '@/components/elements/Switch';
import tw from 'twin.macro';
import useSWR from 'swr';
import { PaginatedResult } from '@/api/http';
import Pagination from '@/components/elements/Pagination';
import { useLocation } from 'react-router-dom';

export default () => {
    const location = useLocation();
    const defaultPage = Number(new URLSearchParams(location.search).get('page') || '1');

    const [page, setPage] = useState(!isNaN(defaultPage) && defaultPage > 0 ? defaultPage : 1);
    const { clearFlashes, clearAndAddHttpError } = useFlash();
    const uuid = useStoreState((state) => state.user.data!.uuid);
    const rootAdmin = useStoreState((state) => state.user.data!.rootAdmin);
    const [search, setSearch] = useState('');
    const [states, setStates] = useState<Record<string, { state: CardState; stats: ServerStats | null }>>({});
    const [showOnlyAdmin, setShowOnlyAdmin] = usePersistedState(`${uuid}:show_all_servers`, false);

    const { data: servers, error } = useSWR<PaginatedResult<Server>>(
        ['/api/client/servers', showOnlyAdmin && rootAdmin, page],
        () => getServers({ page, type: showOnlyAdmin && rootAdmin ? 'admin' : undefined })
    );

    useEffect(() => {
        setPage(1);
    }, [showOnlyAdmin]);

    useEffect(() => {
        if (!servers) return;
        if (servers.pagination.currentPage > 1 && !servers.items.length) {
            setPage(1);
        }
    }, [servers?.pagination.currentPage]);

    useEffect(() => {
        // Don't use react-router to handle changing this part of the URL, otherwise it
        // triggers a needless re-render. We just want to track this in the URL incase the
        // user refreshes the page.
        window.history.replaceState(null, document.title, `/${page <= 1 ? '' : `?page=${page}`}`);
    }, [page]);

    useEffect(() => {
        if (error) clearAndAddHttpError({ key: 'dashboard', error });
        if (!error) clearFlashes('dashboard');
    }, [error]);

    const onState = (uuid: string, state: CardState, stats: ServerStats | null) =>
        setStates((s) => ({ ...s, [uuid]: { state, stats } }));
    // Seulement les serveurs de la page affichée
    const known = (servers?.items || []).map((server) => states[server.uuid]).filter((v) => !!v);
    const up = known.filter((v) => v.state === 'up').length;
    const down = known.filter((v) => v.state === 'down').length;
    const sum = (pick: (s: ServerStats) => number) =>
        known.reduce((total, v) => total + (v.stats && v.state !== 'down' ? pick(v.stats) : 0), 0);
    const tiles = [
        { label: 'En ligne', value: `${up} / ${servers?.items.length || 0}` },
        { label: 'Processeur', value: `${sum((s) => s.cpuUsagePercent).toFixed(1)} %` },
        { label: 'Mémoire', value: bytesToString(sum((s) => s.memoryUsageInBytes)) },
        { label: 'Disque', value: bytesToString(sum((s) => s.diskUsageInBytes)) },
    ];
    const total = servers?.items.length || 0;
    const needle = search.trim().toLowerCase();

    return (
        <PageContentBlock title={'Vue d’ensemble'} showFlashKey={'dashboard'}>
            <div className={'sentinelle-top'}>
                <div>
                    <h1 className={'sentinelle-h1'}>Vue d’ensemble</h1>
                    <p className={'sentinelle-sub'}>
                        {up} / {total} en ligne
                    </p>
                </div>
                {servers && total > 0 && (
                    <span className={`sentinelle-pill ${down > 0 ? 'bad' : ''}`}>
                        <b />
                        {down > 0 ? `${down} serveur${down > 1 ? 's' : ''} hors ligne` : 'Tout fonctionne'}
                    </span>
                )}
                <div className={'flex items-center gap-4 ml-auto flex-wrap'}>
                    {rootAdmin && (
                        <label className={'flex items-center gap-2 text-sm text-neutral-400'}>
                            <Switch
                                name={'show_all_servers'}
                                defaultChecked={showOnlyAdmin}
                                onChange={() => setShowOnlyAdmin((s) => !s)}
                            />
                            Serveurs des autres
                        </label>
                    )}
                    <input
                        type={'search'}
                        className={'sentinelle-search'}
                        placeholder={'Rechercher un serveur…'}
                        value={search}
                        onChange={(e) => setSearch(e.currentTarget.value)}
                    />
                </div>
            </div>
            {!servers ? (
                <Spinner centered size={'large'} />
            ) : (
                <Pagination data={servers} onPageSelect={setPage}>
                    {({ items }) => {
                        const shown = items.filter((server) => server.name.toLowerCase().includes(needle));

                        return shown.length > 0 ? (
                            <>
                                <div className={'grid grid-cols-2 md:grid-cols-4 gap-2 mb-3'}>
                                    {tiles.map((tile) => (
                                        <div key={tile.label} className={'sentinelle-glass px-4 py-3'}>
                                            <p className={'text-xs text-neutral-400'}>{tile.label}</p>
                                            <p className={'font-mono text-xl text-neutral-100'}>{tile.value}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className={'sentinelle-grid'}>
                                    {shown.map((server) => (
                                        <ServerRow key={server.uuid} server={server} onState={onState} />
                                    ))}
                                </div>
                                <RecentActivity servers={items} />
                            </>
                        ) : (
                            <p css={tw`text-center text-sm text-neutral-400`}>
                                {needle
                                    ? 'Aucun serveur ne correspond.'
                                    : showOnlyAdmin
                                    ? 'Aucun autre serveur à afficher.'
                                    : 'Aucun serveur n’est associé à ton compte.'}
                            </p>
                        );
                    }}
                </Pagination>
            )}
        </PageContentBlock>
    );
};
