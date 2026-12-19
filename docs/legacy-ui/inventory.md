# Legacy UI inventory

Every file of the legacy Create React App frontend (tag `legacy-baseline-2025`, commit `9452ee0`) with its treatment under the hybrid decision **FD-1** (Readiness §11.4). Paths are the quarantine locations after task 0.18.

**Treatments:** **REF** = design or product reference only (never built); **REDESIGN (Rd n)** = rebuilt in that roadmap phase from the reference, the design tokens and the v3 API contract; **REUSE?** = code may be ported after a technical, security and contract review; **DISCARD** = no reference value (kept readable in the quarantine and in git history, never built).

**Status column:** `preserved` until the redesign merges, then `rebuilt` (with the PR). Removing the quarantine or this pack requires the owner's approval **AP-11** after reviewing the completed redesigns (FD-1.1); a fully `rebuilt` inventory does not trigger removal by itself.

## Source files (50 files under `src/`)

| Path | Kind | Treatment | Phase | Brief | Status |
|---|---|---|---|---|---|
| `legacy/cra-2025/src/AIPersonalizationSettings.jsx` | Settings sub-page | REF → REDESIGN | Rd 7 | screens/settings.md | preserved |
| `legacy/cra-2025/src/AboutPage.jsx` | Screen (dead) | REF → REDESIGN | Rd 5 | screens/about.md | preserved |
| `legacy/cra-2025/src/AccountSettings.jsx` | Settings sub-page | REF (layout) → REDESIGN | Rd 1 | screens/settings.md | preserved |
| `legacy/cra-2025/src/App.css` | CRA sample CSS | DISCARD | — | — | preserved |
| `legacy/cra-2025/src/App.jsx` | Dead router | DISCARD | — | — | preserved |
| `legacy/cra-2025/src/App.test.tsx` | CRA test | DISCARD | — | — | preserved |
| `legacy/cra-2025/src/App.tsx` | Shell / router | REF (shell part) → REDESIGN | Phase 0 (task 0.19) | design-tokens.md | preserved |
| `legacy/cra-2025/src/AuthContext.tsx` | State (token in localStorage) | DISCARD — anti-pattern | — | — | preserved |
| `legacy/cra-2025/src/CreatePost.tsx` | Screen | REF → REDESIGN | Rd 2 / Rd 3 | screens/create-post.md | preserved |
| `legacy/cra-2025/src/Debug.tsx` | Screen (displays the token) | DISCARD — never carry forward | — | — | preserved |
| `legacy/cra-2025/src/DeleteAccount.jsx` | Settings sub-page | REF → REDESIGN | Rd 5 | screens/delete-account.md | preserved |
| `legacy/cra-2025/src/FeedSettings.jsx` | Settings sub-page | REF → REDESIGN | Rd 3 | screens/settings.md | preserved |
| `legacy/cra-2025/src/Home.tsx` | Screen | REF → REDESIGN | Rd 3 | screens/home-feed.md | preserved |
| `legacy/cra-2025/src/Layout.tsx` | Shell | REF → REDESIGN | Phase 0 (task 0.19) | design-tokens.md | preserved |
| `legacy/cra-2025/src/Leaderboard.tsx` | Screen | REF → REDESIGN | Rd 4 | screens/leaderboard.md | preserved |
| `legacy/cra-2025/src/LeaderboardPage.jsx` | Screen (dead) | REF → REDESIGN | Rd 4 | screens/leaderboard.md | preserved |
| `legacy/cra-2025/src/LeftSidebar.tsx` | Shell | REF → REDESIGN | Phase 0 (task 0.19) | design-tokens.md | preserved |
| `legacy/cra-2025/src/Login.tsx` | Screen | REF → REDESIGN | Rd 1 | screens/login.md | preserved |
| `legacy/cra-2025/src/NotificationsSettings.jsx` | Settings sub-page | REF → REDESIGN | Rd 3 / Rd 6 | screens/settings.md | preserved |
| `legacy/cra-2025/src/PostBetslip.tsx` | Screen (unused) | REF → REDESIGN | Rd 2 | screens/create-post.md | preserved |
| `legacy/cra-2025/src/PrivacySettings.jsx` | Settings sub-page | REF → REDESIGN | Rd 3 / Rd 5 | screens/settings.md | preserved |
| `legacy/cra-2025/src/Profile.tsx` | Screen | REF → REDESIGN | Rd 1 / Rd 4 | screens/profile-own.md | preserved |
| `legacy/cra-2025/src/ProfilePage.jsx` | Screen (dead) | REF | — | screens/profile-public.md | preserved |
| `legacy/cra-2025/src/ProfileSettings.jsx` | Settings sub-page | REF → REDESIGN | Rd 1 | screens/settings.md | preserved |
| `legacy/cra-2025/src/PunditToolsSettings.jsx` | Settings sub-page | REF → REDESIGN | Rd 6 | screens/settings.md | preserved |
| `legacy/cra-2025/src/Register.tsx` | Screen | REF → REDESIGN | Rd 1 | screens/registration.md | preserved |
| `legacy/cra-2025/src/RightSidebar.tsx` | Shell | REF → REDESIGN | Phase 0 (task 0.19) | design-tokens.md | preserved |
| `legacy/cra-2025/src/SecuritySettings.jsx` | Settings sub-page | REF → REDESIGN | Rd 1 | screens/settings.md | preserved |
| `legacy/cra-2025/src/Settings.tsx` | Screen (unused duplicate) | DISCARD | — | — | preserved |
| `legacy/cra-2025/src/SettingsPage.jsx` | Screen | REF → REDESIGN | per phase | screens/settings.md | preserved |
| `legacy/cra-2025/src/SlipCard.jsx` | Component | REF → REDESIGN | Rd 3 | screens/home-feed.md | preserved |
| `legacy/cra-2025/src/Sparkline.jsx` | Component (duplicate) | DISCARD | — | — | preserved |
| `legacy/cra-2025/src/Sparkline.tsx` | Component | REUSE? (after review) | Rd 4 | screens/leaderboard.md | preserved |
| `legacy/cra-2025/src/SubscriptionPage.jsx` | Screen (dead) | REF → REDESIGN | Rd 6 | screens/subscriptions.md | preserved |
| `legacy/cra-2025/src/Subscriptions.tsx` | Screen (mock data) | REF → REDESIGN | Rd 6 | screens/subscriptions.md | preserved |
| `legacy/cra-2025/src/UserProfile.tsx` | Screen | REF → REDESIGN | Rd 3 / Rd 4 / Rd 6 | screens/profile-public.md | preserved |
| `legacy/cra-2025/src/UserProfileCard.tsx` | Component | REF → REDESIGN | Rd 3 | screens/profile-public.md | preserved |
| `legacy/cra-2025/src/UserProfileImage.tsx` | Component (unused) | DISCARD | — | — | preserved |
| `legacy/cra-2025/src/WalletSettings.jsx` | Settings sub-page | REF → REDESIGN (as payouts) | Rd 7 | screens/settings.md | preserved |
| `legacy/cra-2025/src/authService.ts` | Service | DISCARD (generated client) | — | — | preserved |
| `legacy/cra-2025/src/betslipService.ts` | Service | DISCARD (generated client) | — | — | preserved |
| `legacy/cra-2025/src/index.css` | Tailwind directives only | DISCARD as file; captured in tokens | — | design-tokens.md | preserved |
| `legacy/cra-2025/src/index.tsx` | CRA entry | DISCARD | — | — | preserved |
| `legacy/cra-2025/src/logo.svg` | React logo | DISCARD | — | — | preserved |
| `legacy/cra-2025/src/profileService.ts` | Service | DISCARD (generated client) | — | — | preserved |
| `legacy/cra-2025/src/react-app-env.d.ts` | CRA types | DISCARD | — | — | preserved |
| `legacy/cra-2025/src/reportWebVitals.ts` | CRA scaffolding | DISCARD | — | — | preserved |
| `legacy/cra-2025/src/setupTests.ts` | CRA scaffolding | DISCARD | — | — | preserved |
| `legacy/cra-2025/src/subscriptionService.ts` | Service | DISCARD (generated client) | — | — | preserved |
| `legacy/cra-2025/src/userService.ts` | Service | DISCARD (generated client) | — | — | preserved |

## Root files

| Original path | Disposition in task 0.18 | Notes |
|---|---|---|
| `package.json` | Moved to `legacy/cra-2025/package.legacy.json.txt` | Renamed so npm, Dependabot and editors ignore it (FG-5) |
| `package-lock.json` | **Deleted** (kept in history and the tag) | A live lockfile in the quarantine would trigger audit and Dependabot alerts |
| `tsconfig.json` | Moved to `legacy/cra-2025/tsconfig.legacy.json.txt` | |
| `tailwind.config.js` | Moved to `legacy/cra-2025/tailwind.config.legacy.js.txt` | Default theme only; captured in `design-tokens.md` |
| `postcss.config.js` | Moved to `legacy/cra-2025/postcss.config.legacy.js.txt` | |
| `README.md` | Moved to `legacy/cra-2025/README.legacy.md` | CRA boilerplate README |
| `AboutPage.jsx`, `AccountSettings.jsx`, `ProfileSettings.jsx`, `SettingsPage.jsx` (root) | **Deleted** | 0-byte files with no content |
| `tools/*.js` (4 files) | **Deleted** | Ad-hoc JSX div-matching scripts; no reference value |

## Public assets

See `asset-register.md` for sizes and hashes.

| Original path | Disposition | Treatment |
|---|---|---|
| `public/logos/*.png` (8 bookmaker logos) | Moved to `legacy/cra-2025/public/logos/` | Preserved as reference; **not shipped** (third-party trademarks, W3-D15 open) |
| `public/favicon.ico`, `logo192.png`, `logo512.png` | **Deleted** | CRA/React defaults, not SBS identity |
| `public/manifest.json`, `public/index.html`, `public/robots.txt` | **Deleted** | CRA defaults ("Create React App Sample"); new equivalents in task 0.11a |

## Note on DISCARD source files

The plan (task 0.18 step 4) moves the whole `src/` tree into the quarantine, while Readiness §11.5 says DISCARD items are deleted. Task 0.18 follows the plan's explicit step list: DISCARD **source** files stay readable in the quarantine (marked DISCARD above), and only the items listed in step 5 were deleted. This keeps the security anti-patterns visible to reviewers as examples of what must not be carried forward (Readiness §11.6), and leaves all removal to AP-11.
