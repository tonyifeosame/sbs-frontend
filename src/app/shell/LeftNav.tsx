import { NavLink } from 'react-router';
import { NAV_ITEMS } from './navItems';
import { Wordmark } from './Wordmark';

const pill = 'block rounded-pill px-4 py-2 text-lg hover:bg-canvas';

export function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <ul className="space-y-1">
      {NAV_ITEMS.map((item) => (
        <li key={item.to}>
          <NavLink
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) => `${pill} ${isActive ? 'font-semibold text-brand' : 'text-text'}`}
          >
            {item.label}
          </NavLink>
        </li>
      ))}
    </ul>
  );
}

/** Desktop/tablet left navigation (legacy LeftSidebar pattern, 16rem, sticky). */
export function LeftNav() {
  return (
    <nav aria-label="Main" className="sticky top-0 h-screen w-nav shrink-0 space-y-6 p-4">
      <Wordmark />
      <NavLinks />
    </nav>
  );
}
