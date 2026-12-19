# Phase 0 visual review: new shell compared with the legacy shell

Task 0.19 acceptance evidence (FD-1, FD-1.2). **Status: review done (2026-12-19); awaiting the owner's
sign-off on the screenshots below.** The sign-off does **not** finalise the brand: W3-D22 (colour), W3-D23 (logo, typography) and W3-D26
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

Taken on 2026-12-19 from the dev server (`http://127.0.0.1:5173`, proxying to the
local API against a disposable, migrated database) with headless Microsoft Edge
at three widths: 390 px (mobile), 900 px (tablet) and 1440 px (desktop). They
are kept outside the repository (binary evidence), in
`C:\sbs\SBS-PHASE-0-evidence\visual-review\`:

| Screen | Files |
|---|---|
| Home shell | `home-{mobile,tablet,desktop}.png` |
| Mobile navigation (menu open) | `nav-mobile-open.png` |
| System Status, ready (live API, database ok) | `status-ready-{mobile,tablet,desktop}.png` |
| Loading (response delayed) | `status-loading-desktop.png` |
| Not ready (503 problem: database failing, Redis degraded) | `status-not-ready-desktop.png` |
| Ready with a degraded optional dependency | `status-degraded-desktop.png` |
| API unreachable (network error) | `status-network-error-desktop.png` |
| Not found | `not-found-desktop.png` |
| Keyboard focus | `keyboard-focus-desktop.png` |

Legacy screenshots: none supplied. They are optional (FD-1.3, W3-D21), and the
legacy app is not started to capture them.

## Review (2026-12-19)

Automated: axe-core 4 (WCAG 2.0/2.1 A and AA plus best practice) found **no
violations** on home, status and not-found at all three widths; `npm run
tokens:contrast` passes all 15 text pairs. Keyboard: every link and button
shows a 2 px indigo (`accent`) focus outline; the mobile menu button toggles
`aria-expanded`; one `main`, one `nav` and one `h1` per page; `lang="en"`.

Matches the brand direction (provisional values):
- SureBetSlips text wordmark in brand blue; blue primary, indigo focus;
- grey neutrals (canvas, borders, muted text), white cards with rounded
  corners and a light shadow;
- semantic status pills (OK green, Failing red, Degraded amber, Not
  configured grey), always with a text label;
- three columns on desktop, two on tablet (rail hidden), a top bar with a menu
  on mobile.

Polish items (not blocking; for the Rd 1 shell work):
1. The gap between the wordmark and the first navigation item is tight: the
   "Home" focus ring overlaps the wordmark's baseline.
2. Navigation items are indented relative to the wordmark and widely spaced.
3. The loading state is a 16 px spinner only (its label is screen-reader
   text); a visible "Checking the API…" line would help.
4. The home page and the right rail are Phase 0 placeholders.

Still provisional, not decided by this sign-off: the colour values (W3-D22),
the logo and typeface (W3-D23: system font stack, text wordmark) and the
responsive and accessibility targets (W3-D26).

## Sign-off

| Role | Name | Date | Decision |
|---|---|---|---|
| Owner (PO) | — | — | pending: the review and screenshots are ready (2026-12-19); the decision is the owner's |
