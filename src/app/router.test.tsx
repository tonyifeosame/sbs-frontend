import { screen } from '@testing-library/react';
import type { RouteObject } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import { renderRoute } from '../test/render';
import { routes } from './router';

function flattenPaths(list: RouteObject[]): string[] {
  return list.flatMap((r) => [...(r.path ? [r.path] : []), ...flattenPaths(r.children ?? [])]);
}

describe('route table (FG-6)', () => {
  it('is exactly the approved Phase 0 list', () => {
    expect(flattenPaths(routes)).toEqual(['/', '/status', '*']);
  });

  it('contains no debug, internal or token routes', () => {
    for (const path of flattenPaths(routes)) {
      expect(path).not.toMatch(/debug|\/dev\b|\/_internal|token/i);
    }
  });
});

describe('routes', () => {
  it('renders the home placeholder inside the shell', async () => {
    renderRoute('/');
    expect(await screen.findByText('SureBetSlips is being rebuilt.')).toBeInTheDocument();
    expect(screen.getAllByRole('navigation', { name: 'Main' }).length).toBeGreaterThan(0);
  });

  it('renders 404 for an unknown route', async () => {
    renderRoute('/no-such-page');
    expect(await screen.findByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  });

  it('shows the error fallback when a route component throws', async () => {
    const { routes: table } = await import('./router');
    const { createMemoryRouter, RouterProvider } = await import('react-router');
    const { render } = await import('@testing-library/react');
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    function Boom(): never {
      throw new Error('kaboom');
    }
    const root = table[0]!;
    const router = createMemoryRouter(
      [
        {
          element: root.element,
          errorElement: root.errorElement,
          children: [{ path: '/', element: <Boom /> }],
        },
      ],
      { initialEntries: ['/'] },
    );
    render(<RouterProvider router={router} />);
    expect(await screen.findByRole('alert')).toHaveTextContent('Something went wrong');
    expect(screen.queryByText('kaboom')).not.toBeInTheDocument();
    errorSpy.mockRestore();
  });
});
