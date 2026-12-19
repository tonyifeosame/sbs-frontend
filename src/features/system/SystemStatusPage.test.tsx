import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { fixtures, handlers } from '../../test/msw/handlers';
import { server } from '../../test/msw/server';
import { renderRoute } from '../../test/render';

function row(name: string) {
  return within(screen.getByRole('row', { name: new RegExp(name) }));
}

describe('System Status', () => {
  it('shows a ready API with every check, version and commit', async () => {
    renderRoute('/status');
    expect(await screen.findByTestId('overall')).toHaveTextContent('Ready');
    expect(row('Database').getByText('OK')).toBeInTheDocument();
    expect(row('Redis').getByText('OK')).toBeInTheDocument();
    expect(row('Object storage').getByText('Not configured')).toBeInTheDocument();
    expect(screen.getByText('v0.0.0-test')).toBeInTheDocument();
    expect(screen.getByText('abc123def456')).toBeInTheDocument();
    expect(screen.getByText(/Last checked:/)).toBeInTheDocument();
  });

  it('shows the problem title and checks for a 503', async () => {
    server.use(handlers.notReady());
    renderRoute('/status');
    expect(await screen.findByTestId('overall')).toHaveTextContent('Not ready');
    expect(screen.getByText('Service not ready')).toBeInTheDocument();
    expect(row('Database').getByText('Failing')).toBeInTheDocument();
    expect(row('Redis').getByText('Degraded')).toBeInTheDocument();
    expect(screen.queryByText(/req-test/)).not.toBeInTheDocument();
  });

  it('shows all not_configured without a database (Phase 0 before AP-6)', async () => {
    server.use(handlers.notReady(fixtures.allNotConfigured));
    renderRoute('/status');
    expect(await screen.findByTestId('overall')).toHaveTextContent('Not ready');
    expect(screen.getAllByText('Not configured')).toHaveLength(3);
  });

  it('shows a friendly message on network failure', async () => {
    server.use(...handlers.networkError());
    renderRoute('/status');
    expect(await screen.findByRole('alert')).toHaveTextContent('Cannot reach the SureBetSlips API');
  });

  it('renders only allowlisted fields (FG-8)', async () => {
    server.use(
      handlers.readyRaw({
        status: 'ready',
        checks: { database: 'ok', redis: 'ok', objectstore: 'ok', secretstore: 'ok' },
        dsn: 'postgres://sbs_app:hunter2@db.internal:5432/surebetslips',
        host: 'db.internal',
        token: 'eyJhbGciOi',
      }),
      handlers.healthRaw({
        status: 'ok',
        version: 'v1',
        commit: 'c1',
        hostname: 'api-7f9c',
        token: 'eyJhbGciOi',
      }),
    );
    const { container } = renderRoute('/status');
    await screen.findByTestId('overall');
    const text = container.textContent ?? '';
    for (const leaked of ['hunter2', 'db.internal', 'eyJhbGciOi', 'api-7f9c', 'secretstore', 'postgres://']) {
      expect(text).not.toContain(leaked);
    }
  });

  it('refreshes on demand', async () => {
    renderRoute('/status');
    expect(await screen.findByTestId('overall')).toHaveTextContent('Ready');
    server.use(handlers.notReady());
    await userEvent.click(screen.getByRole('button', { name: 'Refresh' }));
    expect(await screen.findByText('Service not ready')).toBeInTheDocument();
  });
});
