import { Outlet } from 'react-router';
import { AppShell } from './AppShell';

/** Layout route: every page renders inside the shell. */
export function RootLayout() {
  return (
    <AppShell>
      <Outlet />
    </AppShell>
  );
}
