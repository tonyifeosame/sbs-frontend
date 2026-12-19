# ADR 0001: Hybrid frontend approach

- **Status:** FD-1, FD-1.1, FD-1.2 and FD-1.3 are **confirmed** (owner instruction,
  2026-12-19). The open items below are **not** decided. Phase 0 uses their
  recommended values provisionally, and each one is labelled as provisional
  where it is used.
- **Date:** 2026-12-19

## Decision (confirmed)

| ID | Decision | How Phase 0 applies it |
|---|---|---|
| FD-1 | Preserve the visual identity and the useful screens; redesign what doesn't fit. Rebuild the foundation on React, TypeScript, Vite and Tailwind. Never carry forward insecure token storage, the `/debug` page, password logging or mock data in production flows | New Vite foundation (task 0.11a); the legacy app is quarantined and referenced only (task 0.18); guard rules FG-0 to FG-8 make the "never carry forward" items CI failures |
| FD-1.1 | The legacy material is kept until the owner approves its removal (AP-11) | `legacy/cra-2025/` and `docs/legacy-ui/` stay; nothing is deleted automatically |
| FD-1.2 | Limited brand: keep the recognisable elements as semantic tokens. Brand colour, logo and typography are **not** finalised | `src/styles/tokens.css`, every value labelled provisional; the mapping is in `docs/legacy-ui/design-tokens.md` |
| FD-1.3 | Screenshots are optional and do not block Phase 0 | References are the source, styles, assets and written screen briefs |

## Open items: provisional values used

| Item | Question | Provisional value used in Phase 0 | Approver |
|---|---|---|---|
| W3-D10 | Frontend majors | Tailwind 4.3.5, React Router 7.18.8, TypeScript 5.9.3 (the latest releases were TypeScript 7 and React Router 8; the plan's majors were kept) | TECH |
| W3-D14 | How the legacy code is preserved | Option (a): quarantine via `git mv` in `legacy/cra-2025/`, excluded from every tool, plus the tag and the reference pack | PO |
| W3-D21 | Will the owner supply screenshots? | None so far; not a blocker | PO |
| W3-D22 | Final brand colour | `--color-brand` blue-600 `#2563eb`, `--color-accent` indigo-600 `#4f46e5` | PO |
| W3-D23 | Logo, favicon, typeface | Text wordmark, system font stack, interim "SBS" text-mark favicon | PO |
| W3-D24 | API base URL | Same-origin `/api/v1` (Vite proxy in development) | TECH |
| W3-D25 | Source layout | v3 §14.3: `src/api`, `src/app`, `src/features/<module>`, `src/components/ui` | TECH |
| W3-D26 | Accessibility and responsive targets | WCAG 2.2 AA and mobile-first: rail hidden below 64rem, nav becomes a top bar below 48rem | PO + TECH |

Related open items:
- W3-D6, spec sync: pinned copy plus `api:sync`, recorded in `api/SOURCE`.
- W3-D15, bookmaker logos: text names; the logo files are preserved but not shipped.
- W3-D17, Node 24 and npm: used as recommended.

Each item is recorded here as decided only after its approver decides it.

## Consequences

- When a brand decision is made, it changes token values only, not screens.
- Every product screen from Rd 1 onwards is designed from the references; it
  is never ported by copying legacy code.
- Removing the quarantine needs AP-11 and a separate change.
