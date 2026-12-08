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

export default () => {
    const location = useLocation();

    return (
        <>
            <NavigationBar section={'Mon compte'}>
                {location.pathname.startsWith('/account') &&
                    routes.account
                        .filter((route) => !!route.name)
                        .map(({ path, name, icon, exact = false }) => (
                            <NavLink
                                key={path}
                                to={`/account/${path}`.replace('//', '/')}
                                exact={exact}
                                className={'sentinelle-nav'}
                                activeClassName={'on'}
                            >
                                {icon && <FontAwesomeIcon icon={icon} fixedWidth />}
                                {name}
                            </NavLink>
                        ))}
            </NavigationBar>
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
