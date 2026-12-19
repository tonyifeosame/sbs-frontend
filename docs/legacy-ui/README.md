# Legacy UI reference pack

**Reference only. Never import, build or run the legacy code.**

This pack preserves the legacy Create React App frontend as design and product references before it is replaced, as required by the confirmed hybrid decision **FD-1** ("preserve the visual identity and useful screens, but redesign what doesn't fit"). It was written in WS-03 Phase 0 task 0.18, **before** any legacy file was moved.

| File | Contents |
|---|---|
| `inventory.md` | Every legacy file with its treatment (REF / REDESIGN / REUSE? / DISCARD), target phase and status |
| `design-tokens.md` | How the legacy visual language maps to the new semantic design tokens |
| `asset-register.md` | Every legacy static asset with size, SHA-256, origin, licence status and "shipped: no" |
| `screens/*.md` | One brief per preserved screen: purpose, layout, fields and states, what to keep, what to change and why, replacing v3 endpoints, phase, security notes |
| `screenshots/` | Optional owner-supplied screenshots (FD-1.3). Empty: none were supplied, and the legacy app was **not** started to capture any |
| `phase0-visual-review.md` | Task 0.19: the new shell compared with the legacy shell |

The legacy code itself is in `legacy/cra-2025/` (quarantined: excluded from the build, lint, type-check, tests, Tailwind scanning and the bundle by guard rules FG-5 and FG-7). The untouched original is also at the git tag `legacy-baseline-2025` (commit `9452ee0`).

**Retention (FD-1.1).** This pack and the quarantine are kept until the owner explicitly approves their removal after reviewing the completed redesigns (**AP-11**). Nothing removes them automatically.

**Known insecure code in the quarantine** (do not copy): access token in `localStorage` (`AuthContext.tsx` and services), a `/debug` page that displays the token (`Debug.tsx`), passwords logged to the console (`AccountSettings.jsx`), hard-coded `http://localhost:8080`, and mock data presented as real.
