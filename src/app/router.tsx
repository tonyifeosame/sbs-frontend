import { createBrowserRouter, type RouteObject } from 'react-router';
import { NotFoundPage } from '../features/errors/NotFoundPage';
import { HomePlaceholder } from '../features/home/HomePlaceholder';
import { SystemStatusPage } from '../features/system/SystemStatusPage';
import { RouteError } from './ErrorBoundary';
import { RootLayout } from './shell/RootLayout';

/**
 * The approved route table (FG-6). Phase 0: exactly `/`, `/status` and `*`.
 * Adding a route means changing router.test.tsx in the same reviewed change.
 */
export const routes: RouteObject[] = [
  {
    element: <RootLayout />,
    errorElement: <RouteError />,
    children: [
      { path: '/', element: <HomePlaceholder /> },
      { path: '/status', element: <SystemStatusPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];

export function createAppRouter() {
  return createBrowserRouter(routes);
}
