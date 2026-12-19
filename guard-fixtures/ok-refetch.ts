// expect: none
// Identifier rules must not misfire on TanStack Query's refetch() or on design tokens.
declare const query: { refetch: () => Promise<void> };
const tokenColour = 'var(--color-brand)';
export const reload = () => query.refetch().then(() => tokenColour);
