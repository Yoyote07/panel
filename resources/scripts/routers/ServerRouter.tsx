import TransferListener from '@/components/server/TransferListener';
import React, { useEffect, useState } from 'react';
import { NavLink, Route, Switch, useRouteMatch } from 'react-router-dom';
import NavigationBar from '@/components/NavigationBar';
import TransitionRouter from '@/TransitionRouter';
import WebsocketHandler from '@/components/server/WebsocketHandler';
import { ServerContext } from '@/state/server';
import Can from '@/components/elements/Can';
import Spinner from '@/components/elements/Spinner';
import { NotFound, ServerError } from '@/components/elements/ScreenBlock';
import { httpErrorToHuman } from '@/api/http';
import { useStoreState } from 'easy-peasy';
import InstallListener from '@/components/server/InstallListener';
import ErrorBoundary from '@/components/elements/ErrorBoundary';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faExternalLinkAlt } from '@fortawesome/free-solid-svg-icons';
import { useLocation } from 'react-router';
import ConflictStateRenderer from '@/components/server/ConflictStateRenderer';
import PermissionRoute from '@/components/elements/PermissionRoute';
import routes from '@/routers/routes';
import ContentContainer from '@/components/elements/ContentContainer';
import PowerButtons from '@/components/server/console/PowerButtons';
import { ip } from '@/lib/formatters';

// Pastille d'état du serveur, aux couleurs Sentinelle
const POWER: Record<string, { css: string; label: string }> = {
    running: { css: '', label: 'En ligne' },
    starting: { css: 'wait', label: 'Démarrage' },
    stopping: { css: 'wait', label: 'Arrêt en cours' },
    offline: { css: 'bad', label: 'Hors ligne' },
};

export default () => {
    const match = useRouteMatch<{ id: string }>();
    const location = useLocation();

    const rootAdmin = useStoreState((state) => state.user.data!.rootAdmin);
    const [error, setError] = useState('');

    const name = ServerContext.useStoreState((state) => state.server.data?.name);
    const status = ServerContext.useStoreState((state) => state.status.value);
    const address = ServerContext.useStoreState((state) => {
        const match = state.server.data?.allocations.find((allocation) => allocation.isDefault);
        return match ? `${match.alias || ip(match.ip)}:${match.port}` : '';
    });
    const id = ServerContext.useStoreState((state) => state.server.data?.id);
    const uuid = ServerContext.useStoreState((state) => state.server.data?.uuid);
    const inConflictState = ServerContext.useStoreState((state) => state.server.inConflictState);
    const serverId = ServerContext.useStoreState((state) => state.server.data?.internalId);
    const getServer = ServerContext.useStoreActions((actions) => actions.server.getServer);
    const clearServerState = ServerContext.useStoreActions((actions) => actions.clearServerState);

    const power = (status && POWER[status]) || { css: 'off', label: 'Connexion…' };

    const to = (value: string, url = false) => {
        if (value === '/') {
            return url ? match.url : match.path;
        }
        return `${(url ? match.url : match.path).replace(/\/*$/, '')}/${value.replace(/^\/+/, '')}`;
    };

    useEffect(
        () => () => {
            clearServerState();
        },
        []
    );

    useEffect(() => {
        setError('');

        getServer(match.params.id).catch((error) => {
            console.error(error);
            setError(httpErrorToHuman(error));
        });

        return () => {
            clearServerState();
        };
    }, [match.params.id]);

    return (
        <React.Fragment key={'server-router'}>
            <NavigationBar />
            {!uuid || !id ? (
                error ? (
                    <ServerError message={error} />
                ) : (
                    <Spinner size={'large'} centered />
                )
            ) : (
                <>
                    <ContentContainer>
                        <div className={'sentinelle-top'}>
                            <div className={'sentinelle-card-avatar !w-10 !h-10 !rounded-[11px] text-lg'}>
                                {name?.charAt(0).toUpperCase()}
                            </div>
                            <div className={'min-w-0'}>
                                <h1 className={'sentinelle-h1 truncate'}>{name}</h1>
                                <p className={'sentinelle-sub truncate font-mono'}>{address}</p>
                            </div>
                            <span className={`sentinelle-pill ${power.css}`}>
                                <b />
                                {power.label}
                            </span>
                            <div className={'flex items-center gap-2 ml-auto'}>
                                {rootAdmin && (
                                    // eslint-disable-next-line react/jsx-no-target-blank
                                    <a
                                        href={`/admin/servers/view/${serverId}`}
                                        target={'_blank'}
                                        className={'sentinelle-nav'}
                                        title={'Voir dans l’administration'}
                                    >
                                        <FontAwesomeIcon icon={faExternalLinkAlt} />
                                    </a>
                                )}
                                <Can action={['control.start', 'control.stop', 'control.restart']} matchAny>
                                    <PowerButtons className={'flex space-x-2'} />
                                </Can>
                            </div>
                        </div>
                        <nav className={'sentinelle-tabs'}>
                            {routes.server
                                .filter((route) => !!route.name)
                                .map((route) => {
                                    const link = (
                                        <NavLink
                                            key={route.path}
                                            to={to(route.path, true)}
                                            exact={route.exact}
                                            className={'sentinelle-nav'}
                                            activeClassName={'on'}
                                        >
                                            {route.icon && <FontAwesomeIcon icon={route.icon} />}
                                            {route.name}
                                        </NavLink>
                                    );

                                    return route.permission ? (
                                        <Can key={route.path} action={route.permission} matchAny>
                                            {link}
                                        </Can>
                                    ) : (
                                        link
                                    );
                                })}
                        </nav>
                    </ContentContainer>
                    <InstallListener />
                    <TransferListener />
                    <WebsocketHandler />
                    {inConflictState && (!rootAdmin || (rootAdmin && !location.pathname.endsWith(`/server/${id}`))) ? (
                        <ConflictStateRenderer />
                    ) : (
                        <ErrorBoundary>
                            <TransitionRouter>
                                <Switch location={location}>
                                    {routes.server.map(({ path, permission, component: Component }) => (
                                        <PermissionRoute key={path} permission={permission} path={to(path)} exact>
                                            <Spinner.Suspense>
                                                <Component />
                                            </Spinner.Suspense>
                                        </PermissionRoute>
                                    ))}
                                    <Route path={'*'} component={NotFound} />
                                </Switch>
                            </TransitionRouter>
                        </ErrorBoundary>
                    )}
                </>
            )}
        </React.Fragment>
    );
};
