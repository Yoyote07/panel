import React from 'react';
import { NavLink, Route, Switch } from 'react-router-dom';
import NavigationBar from '@/components/NavigationBar';
import DashboardContainer from '@/components/dashboard/DashboardContainer';
import { NotFound } from '@/components/elements/ScreenBlock';
import TransitionRouter from '@/TransitionRouter';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useLocation } from 'react-router';
import Spinner from '@/components/elements/Spinner';
import routes from '@/routers/routes';
import ContentContainer from '@/components/elements/ContentContainer';

export default () => {
    const location = useLocation();

    return (
        <>
            <NavigationBar />
            {location.pathname.startsWith('/account') && (
                <ContentContainer>
                    <div className={'sentinelle-top'}>
                        <h1 className={'sentinelle-h1'}>Mon compte</h1>
                    </div>
                    <nav className={'sentinelle-tabs'}>
                        {routes.account
                            .filter((route) => !!route.name)
                            .map(({ path, name, icon, exact = false }) => (
                                <NavLink
                                    key={path}
                                    to={`/account/${path}`.replace('//', '/')}
                                    exact={exact}
                                    className={'sentinelle-nav'}
                                    activeClassName={'on'}
                                >
                                    {icon && <FontAwesomeIcon icon={icon} />}
                                    {name}
                                </NavLink>
                            ))}
                    </nav>
                </ContentContainer>
            )}
            <TransitionRouter>
                <React.Suspense fallback={<Spinner centered />}>
                    <Switch location={location}>
                        <Route path={'/'} exact>
                            <DashboardContainer />
                        </Route>
                        {routes.account.map(({ path, component: Component }) => (
                            <Route key={path} path={`/account/${path}`.replace('//', '/')} exact>
                                <Component />
                            </Route>
                        ))}
                        <Route path={'*'}>
                            <NotFound />
                        </Route>
                    </Switch>
                </React.Suspense>
            </TransitionRouter>
        </>
    );
};
