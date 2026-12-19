import { useSyncExternalStore } from 'react';

/** Breakpoints mirror tokens.css (--breakpoint-md, --breakpoint-lg). */
export const MEDIA = {
  mdUp: '(min-width: 48rem)',
  lgUp: '(min-width: 64rem)',
} as const;

/** Subscribes to a media query. Without matchMedia (SSR/tests) it reports desktop. */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      if (typeof window.matchMedia !== 'function') return () => {};
      const list = window.matchMedia(query);
      list.addEventListener('change', onChange);
      return () => list.removeEventListener('change', onChange);
    },
    () => (typeof window.matchMedia === 'function' ? window.matchMedia(query).matches : true),
    () => true,
  );
}
