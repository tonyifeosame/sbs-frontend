import { useState, type ReactNode } from 'react';
import { LeftNav, NavLinks } from './LeftNav';
import { MEDIA, useMediaQuery } from './useMediaQuery';
import { RightRail } from './RightRail';
import { Wordmark } from './Wordmark';

/**
 * Three-column shell (legacy App/LeftSidebar/RightSidebar pattern), mobile-first
 * (W3-D26, provisional): below lg the right rail is hidden; below md the left
 * navigation becomes a top bar with a menu button and content is full width.
 */
export function AppShell({ children }: { children: ReactNode }) {
  const mdUp = useMediaQuery(MEDIA.mdUp);
  const lgUp = useMediaQuery(MEDIA.lgUp);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-canvas text-text">
      <div className="mx-auto flex justify-center">
        {mdUp && <LeftNav />}
        <div className="w-full min-w-0 md:max-w-content">
          {!mdUp && (
            <header className="sticky top-0 z-10 border-b border-border bg-surface px-4 py-3">
              <div className="flex items-center justify-between">
                <Wordmark />
                <button
                  type="button"
                  className="rounded-control border border-border-strong px-3 py-1 text-sm"
                  aria-expanded={menuOpen}
                  aria-controls="mobile-nav"
                  onClick={() => setMenuOpen((open) => !open)}
                >
                  Menu
                </button>
              </div>
              {menuOpen && (
                <nav id="mobile-nav" aria-label="Main" className="mt-3">
                  <NavLinks onNavigate={() => setMenuOpen(false)} />
                </nav>
              )}
            </header>
          )}
          <main className="min-h-screen border-border bg-surface md:border-x">{children}</main>
        </div>
        {lgUp && <RightRail />}
      </div>
    </div>
  );
}
