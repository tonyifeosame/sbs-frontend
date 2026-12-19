# Screen brief: Public profile

| | |
|---|---|
| Legacy source | `legacy/cra-2025/src/UserProfile.tsx`, `legacy/cra-2025/src/UserProfileCard.tsx`, `legacy/cra-2025/src/ProfilePage.jsx` |
| Treatment | REF → REDESIGN (FD-1) |
| Target phase | Rd 3 (social), Rd 4 (stats, credibility), Rd 6 (subscriptions) |
| Screenshots | None supplied (optional, FD-1.3) |

**Purpose.** Show another user's profile and record.

**Layout.** Cover and avatar header, bio, Follow and Message buttons; stat tiles (win rate, total bets, wins, losses, current streak); badges row (Verified, High Win Rate, Top Streak); weekly and monthly sparklines labelled "(mock)"; slips list; detailed stats; subscription plans ("Payments are mocked"). `UserProfileCard` is a compact card (wins, losses, View Full Profile). `ProfilePage.jsx` is a dead placeholder with banner, followers/following, streak tiles and tabs.

**Fields and states.** Loading, user not found, no slips, loaded.

**Keep.** Header, stat-tile grid, badge row, tabs, compact card.

**Change, and why.** Verified stats with denominators (v3 §13.7) and the credibility card with tiers (no win-rate headline for `unrated`); "streaks" and "average odds" are not v3 metrics unless the PO adds them; no mock sparklines or mock payments; premium gating through the single hydration function.

**v3 endpoints that replace its data.** `GET /users/{username}`, `GET /users/{username}/stats`, `GET /users/{username}/credibility`, `GET /users/{username}/slips?status=`, `POST/DELETE /users/{username}/follow`, `GET /tipsters/{username}/plans`.

**Security notes.** Premium fields absent (not null) for unentitled viewers; no mock data in production.
