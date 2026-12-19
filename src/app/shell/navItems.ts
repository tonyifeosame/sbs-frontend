/** Phase 0 navigation: only screens that exist (no links to unbuilt features). */
export const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/status', label: 'System status', end: false },
] as const;
