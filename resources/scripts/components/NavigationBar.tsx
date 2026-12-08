import * as React from 'react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCogs, faSatelliteDish, faSearch, faServer, faUser } from '@fortawesome/free-solid-svg-icons';
import { useStoreState } from 'easy-peasy';
import { ApplicationStore } from '@/state';
import SearchModal from '@/components/dashboard/search/SearchModal';
import useEventListener from '@/plugins/useEventListener';
import http from '@/api/http';
import SpinnerOverlay from '@/components/elements/SpinnerOverlay';

// Barre du haut Sentinelle (même disposition que la Sentinelle d'Uptime Kuma)
export default () => {
    const name = useStoreState((state: ApplicationStore) => state.settings.data!.name);
    const user = useStoreState((state: ApplicationStore) => state.user.data!);
    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const [searching, setSearching] = useState(false);

    useEventListener('keydown', (e: KeyboardEvent) => {
        const tag = ((e.target as HTMLElement).tagName || 'input').toLowerCase();
        if (!searching && e.metaKey && e.key === '/' && ['input', 'textarea'].indexOf(tag) < 0) {
            setSearching(true);
        }
    });

    const onTriggerLogout = () => {
        setIsLoggingOut(true);
        http.post('/auth/logout').finally(() => {
            // @ts-expect-error this is valid
            window.location = '/';
        });
    };

    return (
        <nav className={'sentinelle-topbar'}>
            <SpinnerOverlay visible={isLoggingOut} />
            {searching && <SearchModal appear visible={searching} onDismissed={() => setSearching(false)} />}
            <Link to={'/'} className={'sentinelle-brand'}>
                <span className={'sentinelle-logo'}>
                    <FontAwesomeIcon icon={faSatelliteDish} />
                </span>
                <span className={'hidden sm:inline'}>{name}</span>
            </Link>
            <div className={'sentinelle-links'}>
                <NavLink
                    to={'/'}
                    exact
                    className={'sentinelle-nav'}
                    activeClassName={'on'}
                    isActive={(_, l) => l.pathname === '/' || l.pathname.startsWith('/server')}
                >
                    <FontAwesomeIcon icon={faServer} />
                    <span className={'sentinelle-label'}>Serveurs</span>
                </NavLink>
                <NavLink to={'/account'} className={'sentinelle-nav'} activeClassName={'on'}>
                    <FontAwesomeIcon icon={faUser} />
                    <span className={'sentinelle-label'}>Mon compte</span>
                </NavLink>
                {user.rootAdmin && (
                    <a href={'/admin'} className={'sentinelle-nav'}>
                        <FontAwesomeIcon icon={faCogs} />
                        <span className={'sentinelle-label'}>Administration</span>
                    </a>
                )}
                <button type={'button'} className={'sentinelle-nav'} onClick={() => setSearching(true)}>
                    <FontAwesomeIcon icon={faSearch} />
                    <span className={'sentinelle-label'}>Rechercher</span>
                </button>
            </div>
            <button type={'button'} className={'sentinelle-user'} title={'Se déconnecter'} onClick={onTriggerLogout}>
                <span className={'sentinelle-avatar'}>{user.username.charAt(0).toUpperCase()}</span>
                <span className={'hidden md:flex flex-col text-left leading-tight'}>
                    <span className={'text-sm text-neutral-100'}>{user.username}</span>
                    <span className={'text-xs text-neutral-400'}>Se déconnecter</span>
                </span>
            </button>
        </nav>
    );
};
