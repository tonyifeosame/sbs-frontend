# Phase 0 visual review: new shell compared with the legacy shell

Task 0.19 acceptance evidence (FD-1, FD-1.2). **Status: awaiting PO sign-off.** The sign-off
does **not** finalise the brand: W3-D22 (colour), W3-D23 (logo, typography) and W3-D26
(responsive and accessibility targets) stay open, and every value below is provisional.

Legacy sources compared:
- `legacy/cra-2025/src/App.tsx`;
- `legacy/cra-2025/src/LeftSidebar.tsx`;
- `legacy/cra-2025/src/RightSidebar.tsx`;
- the header of `legacy/cra-2025/src/Home.tsx`.

New sources: `src/app/shell/*`, `src/styles/tokens.css`, `src/components/ui/*`.

## Comparison

| Element | Legacy | New shell | Kept / changed (why) |
|---|---|---|---|
| Page background | `bg-gray-100` | `bg-canvas` (#f3f4f6) | **Kept** (same value, via a token) |
| Three columns | `w-64` nav + `max-w-2xl` centre + `w-80` rail, fixed desktop widths | `w-nav` (16rem) + `max-w-content` (42rem) + `w-rail` (20rem) | **Kept** as a pattern, with the same widths |
| Responsive | None (desktop-only, about 1,248 px wide) | Rail hidden below `lg` (64rem); nav becomes a top bar with a **Menu** button below `md` (48rem) | **Changed**: mobile-first (W3-D26, provisional) |
| Wordmark | "SureBetSlips", `text-2xl font-bold text-blue-600` | Same text, size and weight; `text-brand` (#2563eb), links home | **Kept** (FD-1.2); the colour is a provisional token |
| Nav items | Home and Leaderboard; when signed in, also Profile, AI Punters, Subscriptions and Settings. Each has an emoji icon (🏠 🏆 👤 🤖 💳 ⚙️) | **Home** and **System status** only, as text labels | **Changed**: no links to unbuilt features; no emoji (Readiness §11.2) |
| Nav pill style | `text-lg p-3 rounded-full hover:bg-gray-200`; no active state | `text-lg rounded-pill hover:bg-canvas`; active is `font-semibold text-brand` with `aria-current="page"` | **Kept** shape and size; **added** a visible and announced active state |
| Post / login in nav | "Post Bet" button (`bg-blue-500 rounded-full`) when signed in; profile chip, Logout and a "Login" button at the bottom | None | **Changed**: no composer or authentication in Phase 0 (R8; identity arrives in Rd 1) |
| Centre column | White, side borders, sticky blurred header with For You / Following tabs | White (`bg-surface`), side borders (`border-border`) from `md`; content per route | **Kept** column style; **changed**: no feed tabs (no feed in Phase 0) |
| Right rail | "Trends for you" list with mock data; mock profile card | One "Coming soon" card | **Changed**: no mock data in production flows (FD-1) |
| Cards | `bg-white rounded-lg shadow-sm` | `Card`: `bg-surface rounded-card shadow-card border-border` | **Kept** (same values, via tokens) |
| Buttons | Mixed `bg-blue-500/600` and `bg-indigo-600` | `Button` primary = `bg-brand`, hover `bg-brand-strong`; secondary = bordered surface | **Changed**: one consistent primary (brand); indigo is kept as `accent` (focus ring) |
| Focus | Mixed `ring-indigo-500`, often missing | Global `:focus-visible` outline in `accent` (#4f46e5) | **Changed**: consistent, visible focus (WCAG 2.2 AA, provisional target) |
| Status pills | `bg-green-50 text-green-700`, red, yellow | `StatusBadge` with status tokens and a text label | **Kept** colours; pending darkened to yellow-800 for AA contrast; never colour-only |
| Font | Browser default sans | System UI stack (`--font-sans`) | **Kept** in effect; typography is still open (W3-D23) |
| Favicon / logo | CRA React defaults | Interim "SBS" text-mark favicon | **Changed**: CRA defaults removed; logo is open (W3-D23) |

## Screenshots

- **New shell:** none yet. Screenshots come from the new dev server
  (`npm run dev`, `http://127.0.0.1:5173/` and `/status`), taken by the reviewer
  at sign-off time at three widths: 1280 px, 900 px and 400 px.
- **Legacy:** none supplied. They are optional (FD-1.3, W3-D21). The legacy
  app is not started to capture them.

## Sign-off

| Role | Name | Date | Decision |
|---|---|---|---|
| PO | — | — | pending |
