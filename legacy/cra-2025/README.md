# Legacy CRA frontend (2025) — quarantined

> **Reference only. Never import, build or run anything in this folder.**
>
> It contains known insecure code: the access token stored in `localStorage`
> (`src/AuthContext.tsx` and the services), a `/debug` page that displays the
> token (`src/Debug.tsx`), and passwords logged to the console
> (`src/AccountSettings.jsx`). It also uses hard-coded `http://localhost:8080`
> URLs and mock data presented as real.

This is the legacy Create React App frontend, moved here with `git mv` (history
preserved) by WS-03 Phase 0 task 0.18 under the hybrid decision FD-1. The
untouched original is at the tag `legacy-baseline-2025` (commit `9452ee0`).

- The design references, screen briefs, asset register and inventory are in
  [`docs/legacy-ui/`](../../docs/legacy-ui/README.md).
- `package.json`, `tsconfig.json`, `tailwind.config.js` and `postcss.config.js`
  are renamed `*.legacy.*.txt` so npm, Dependabot, editors and type-checkers do
  not treat this folder as a live project. The lockfile was not kept.
- The new build excludes this folder (guard rules FG-5 and FG-7).
- The bookmaker logos in `public/logos/` are third-party trademarks and are not
  shipped (W3-D15).

**Retention (FD-1.1):** this folder stays until the owner explicitly approves
its removal after reviewing the completed redesigns (AP-11).
