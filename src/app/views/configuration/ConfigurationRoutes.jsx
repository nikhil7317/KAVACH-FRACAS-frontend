import Loadable from 'app/components/Loadable';
import { lazy } from 'react';
import { authRoles } from '../../auth/authRoles';

const Analytics = Loadable(lazy(() => import('./Analytics')));
const ShedList = Loadable(lazy(() => import('./ShedList')));

const ConfigurationRoutes = [
    { path: '/configuration', element: <Analytics />, auth: authRoles.admin },
    { path: '/shedlist', element: <ShedList />, auth: authRoles.admin },
];

export default ConfigurationRoutes;
