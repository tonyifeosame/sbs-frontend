# Legacy visual language → design tokens

The legacy identity is **limited and inconsistent**: the default Tailwind palette, no logo, no typeface, no favicon of its own, and both blue and indigo used for primary actions. Under FD-1.2 the new frontend preserves only its **recognisable elements**, expressed as **semantic design tokens** in `src/styles/tokens.css`. Every value below is **provisional**: brand colour (W3-D22), logo and typography (W3-D23) and the accessibility/layout targets (W3-D26) are open decisions. Changing a decision changes token values, not screens.

Evidence: occurrence counts of Tailwind classes in the legacy `src/*.tsx` and `src/*.jsx` (Readiness §11.2).

| Legacy usage (evidence) | Token | Provisional value | Status |
|---|---|---|---|
| Wordmark, nav, links, primary buttons: `text-blue-600` ×10, `bg-blue-600` ×10, `bg-blue-500` ×7, active-tab `border-blue-500` | `--color-brand` | blue-600 `#2563eb` | Provisional (W3-D22 open) |
| Hover on primary buttons: `hover:bg-blue-600`/`-700` | `--color-brand-strong` | blue-700 `#1d4ed8` | Provisional (W3-D22 open) |
| White text on primary buttons: `text-white` on `bg-blue-*` | `--color-on-brand` | white `#ffffff` | Preserved element |
| Settings buttons, focus rings, sparklines: `ring-indigo-500` ×21, `border-indigo-500` ×16, `bg-indigo-600` ×14, Sparkline `#6366F1` | `--color-accent` | indigo-600 `#4f46e5` | Provisional (W3-D22 open) |
| Cards and columns: `bg-white` ×42 | `--color-surface` | white `#ffffff` | Preserved element |
| Page background: `bg-gray-100` (`App.tsx`) | `--color-canvas` | gray-100 `#f3f4f6` | Preserved element |
| Dividers: `border-gray-200` ×11 | `--color-border` | gray-200 `#e5e7eb` | Preserved element |
| Inputs: `border-gray-300` ×41 | `--color-border-strong` | gray-300 `#d1d5db` | Preserved element |
| Body text: `text-gray-800` ×42, `-700` ×56 | `--color-text` | gray-800 `#1f2937` | Preserved element |
| Secondary text: `text-gray-600` ×74 | `--color-text-muted` | gray-600 `#4b5563` | Preserved element |
| Tertiary text: `text-gray-500` ×46 | `--color-text-subtle` | gray-500 `#6b7280` (large text / non-essential only) | Preserved element |
| Won pill `bg-green-50 text-green-700` | `--color-status-won` / `-won-bg` | green-700 `#15803d` / green-50 `#f0fdf4` | Preserved element |
| Lost pill `bg-red-50 text-red-700` | `--color-status-lost` / `-lost-bg` | red-700 `#b91c1c` / red-50 `#fef2f2` | Preserved element |
| Pending pill `bg-yellow-50 text-yellow-700` | `--color-status-pending` / `-pending-bg` | yellow-800 `#854d0e` / yellow-50 `#fefce8` | Preserved element; darkened from yellow-700 for AA contrast |
| (no legacy equivalent; v3 void/unknown states) | `--color-status-void` / `-void-bg` | gray-600 `#4b5563` / gray-100 `#f3f4f6` | New, neutral |
| Inputs and buttons: `rounded-md` ×60 | `--radius-control` | 0.375rem | Preserved element |
| Cards: `rounded-lg` ×36 | `--radius-card` | 0.5rem | Preserved element |
| Nav pills, avatars, badges: `rounded-full` ×52 | `--radius-pill` | 9999px | Preserved element |
| Cards: `shadow-sm` ×27 | `--shadow-card` | `0 1px 2px 0 rgb(0 0 0 / 0.05)` (Tailwind `shadow-sm`) | Preserved element |
| Raised: `shadow-md` ×23 | `--shadow-raised` | Tailwind `shadow-md` values | Preserved element |
| Default sans stack (no web font) | `--font-sans` | system UI stack | Provisional (W3-D23 open) |
| Left nav `w-64` | `--spacing-nav` (utility `w-nav`) | 16rem | Preserved layout pattern |
| Centre `max-w-2xl` | `--container-content` (utility `max-w-content`) | 42rem | Preserved layout pattern |
| Right rail `w-80` | `--spacing-rail` (utility `w-rail`) | 20rem | Preserved layout pattern |
| (legacy is desktop-only) | `--breakpoint-md`, `--breakpoint-lg` | rail hidden below `lg` (64rem); nav becomes a top bar below `md` (48rem) | Provisional (W3-D26 open) |

Contrast: every token pair used for text is checked against WCAG 2.2 AA (≥ 4.5:1 for normal text) by `npm run tokens:contrast` (task 0.19).

## Confirmation (task 0.19)

This table matches `src/styles/tokens.css` exactly (2026-12-19). Implementation notes:

- Tokens are declared in Tailwind v4's `@theme`, so they become utilities such as
  `bg-brand`, `text-text-muted`, `rounded-card`, `shadow-card`, `w-nav` and `max-w-content`.
- `--color-*: initial` removes Tailwind's default palette, so raw palette classes
  such as `bg-blue-600` generate no CSS. `scripts/ci-guards.mjs` also rejects them in `src/`.
- `npm run tokens:contrast` results, all pairs pass:

  | Pair | Contrast |
  |---|---|
  | text on surface | 14.68:1 |
  | text-muted on surface | 7.56:1 |
  | text-subtle on surface (≥ 3:1 for large/non-essential text) | 4.83:1 |
  | brand on surface | 5.17:1 |
  | on-brand on brand | 5.17:1 |
  | accent focus ring on surface | 6.29:1 |
  | status pairs | 4.79–6.87:1 |

Any later change to a value is recorded here.
