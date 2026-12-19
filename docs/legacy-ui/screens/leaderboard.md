# Screen brief: Leaderboard

| | |
|---|---|
| Legacy source | `legacy/cra-2025/src/Leaderboard.tsx`, `legacy/cra-2025/src/LeaderboardPage.jsx`, `legacy/cra-2025/src/Sparkline.tsx` |
| Treatment | REF → REDESIGN (FD-1) |
| Target phase | Rd 4 |
| Screenshots | None supplied (optional, FD-1.3) |

**Purpose.** Rank tipsters.

**Layout.** Title "Top Pundits & AI Rankings" with a subtitle; Human / AI tabs; time filters (This Week, This Month, All Time); rows with rank, avatar, name, mock bio, sparkline, win rate, wins and losses. The dead `LeaderboardPage.jsx` adds category and sort controls and "Trending" / "Hot Punter" side cards (mock).

**Fields and states.** Loading, empty ("No punters found."), list.

**Keep.** Row layout, Human/AI tabs (v3 separate AI boards, U-17), rank styling. `Sparkline.tsx` is the one REUSE? candidate (pure SVG, typed); port with an accessible label and a token colour after review.

**Change, and why.** Snapshot boards per U-8 (confirmed: ROI and win-rate boards, minimum 20 decided verified slips), denominators shown, no mock bios or sparklines.

**v3 endpoints that replace its data.** `GET /leaderboards`, `GET /leaderboards/{board_code}`.

**Security notes.** Only verified data; boards are snapshots, not live client calculations.
