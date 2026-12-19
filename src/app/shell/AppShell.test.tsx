import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { afterEach, describe, expect, it } from 'vitest';
import { setViewportWidth } from '../../test/matchMedia';
import { AppShell } from './AppShell';

const original = window.matchMedia;
afterEach(() => {
  window.matchMedia = original;
});

function renderShell() {
  return render(
    <MemoryRouter initialEntries={['/status']}>
      <AppShell>
        <p>content</p>
      </AppShell>
    </MemoryRouter>,
  );
}

describe('AppShell', () => {
  it('renders navigation, main content and the right rail on desktop', () => {
    setViewportWidth(1280);
    renderShell();
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
    expect(screen.getByRole('main')).toHaveTextContent('content');
    expect(screen.getByRole('complementary', { name: 'Sidebar' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Menu' })).not.toBeInTheDocument();
  });

  it('hides the right rail below lg', () => {
    setViewportWidth(900);
    renderShell();
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
  });

  it('collapses navigation into a menu below md', async () => {
    setViewportWidth(400);
    renderShell();
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
    const menu = screen.getByRole('button', { name: 'Menu' });
    expect(menu).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(menu);
    expect(menu).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('link', { name: 'System status' })).toBeInTheDocument();
  });

  it('links only to screens that exist and marks the current one', () => {
    setViewportWidth(1280);
    renderShell();
    const nav = screen.getByRole('navigation', { name: 'Main' });
    const links = Array.from(nav.querySelectorAll('a')).map((a) => a.getAttribute('href'));
    expect(links).toEqual(['/', '/', '/status']); // wordmark, Home, System status
    expect(screen.getByRole('link', { name: 'System status' })).toHaveAttribute('aria-current', 'page');
  });
});
