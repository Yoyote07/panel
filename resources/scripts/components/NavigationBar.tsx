import * as React from 'react';
import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCogs, faSatelliteDish, faSearch, faServer, faSignOutAlt, faUser } from '@fortawesome/free-solid-svg-icons';
import { useStoreState } from 'easy-peasy';
import { ApplicationStore } from '@/state';
import SearchModal from '@/components/dashboard/search/SearchModal';
import useEventListener from '@/plugins/useEventListener';
import http from '@/api/http';
import SpinnerOverlay from '@/components/elements/SpinnerOverlay';
import Avatar from '@/components/Avatar';

interface Props {
    // Titre et liens de la section contextuelle (onglets d'un serveur ou du compte)
    section?: string;
    children?: React.ReactNode;
}

// Barre latérale Sentinelle : remplace la barre du haut d'origine
export default ({ section, children }: Props) => {
    const name = useStoreState((state: ApplicationStore) => state.settings.data!.name);
    const user = useStoreState((state: ApplicationStore) => state.user.data!);
    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const [searching, setSearching] = useState(false);

    // Décale le contenu de la page pour laisser la place à la barre (voir GlobalStylesheet)
    useEffect(() => {
        document.body.classList.add('sentinelle-shell');
        return () => document.body.classList.remove('sentinelle-shell');
    }, []);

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
        <aside className={'sentinelle-sidebar'}>
            <SpinnerOverlay visible={isLoggingOut} />
            {searching && <SearchModal appear visible={searching} onDismissed={() => setSearching(false)} />}
            <Link to={'/'} className={'sentinelle-brand'}>
                <span className={'sentinelle-logo'}>
                    <FontAwesomeIcon icon={faSatelliteDish} />
                </span>
                <span className={'truncate'}>{name}</span>
            </Link>
            <nav className={'sentinelle-links'}>
                <NavLink to={'/'} exact className={'sentinelle-nav'} activeClassName={'on'}>
                    <FontAwesomeIcon icon={faServer} fixedWidth />
                    Serveurs
                </NavLink>
                <button type={'button'} className={'sentinelle-nav'} onClick={() => setSearching(true)}>
                    <FontAwesomeIcon icon={faSearch} fixedWidth />
                    Rechercher
                </button>
                <NavLink to={'/account'} className={'sentinelle-nav'} activeClassName={'on'}>
                    <FontAwesomeIcon icon={faUser} fixedWidth />
                    Mon compte
                </NavLink>
                {user.rootAdmin && (
                    <a href={'/admin'} className={'sentinelle-nav'}>
                        <FontAwesomeIcon icon={faCogs} fixedWidth />
                        Administration
                    </a>
                )}
                {children && (
                    <>
                        {section && <p className={'sentinelle-section'}>{section}</p>}
                        {children}
                    </>
                )}
            </nav>
            <div className={'sentinelle-user'}>
                <span className={'h-8 w-8 flex-none'}>
                    <Avatar.User />
                </span>
                <span className={'min-w-0 flex-1'}>
                    <span className={'block truncate text-sm text-neutral-100'}>{user.username}</span>
                    <span className={'block truncate text-xs text-neutral-400'}>{user.email}</span>
                </span>
                <button type={'button'} title={'Se déconnecter'} onClick={onTriggerLogout}>
                    <FontAwesomeIcon icon={faSignOutAlt} />
                </button>
            </div>
        </aside>
    );
};
