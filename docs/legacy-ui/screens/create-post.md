# Screen brief: Create post / betslip publishing

| | |
|---|---|
| Legacy source | `legacy/cra-2025/src/CreatePost.tsx`, `legacy/cra-2025/src/PostBetslip.tsx` |
| Treatment | REF → REDESIGN (FD-1) |
| Target phase | Rd 2 (slip builder), Rd 3 (text composer) |
| Screenshots | None supplied (optional, FD-1.3) |

**Purpose.** Publish a betslip or a text post.

**Layout.** `CreatePost`: a post-type toggle (text / betslip), a bookmaker picker with logos, booking-code input, total odds, stake, description, submit. `PostBetslip` (unused): structured legs, each with home team, away team, market, prediction and odds, plus "Add Another Game".

**Fields and states.** Bookmaker (required), booking code, odds (optional), stake (optional), description. Loading state for the bookmaker list.

**Keep.** Post-type toggle, bookmaker picker interaction, the structured-legs concept (adopted by v3 §20).

**Change, and why.** Legacy sends a payload the backend rejects (mismatch M-series). v3 slip builder: fixture search, market and line validation, eligibility, server-rendered labels; claimed stake/odds within U-2 caps and labelled as claimed; no implication that stake is real money. Bookmaker logos are not shipped until W3-D15 (text names meanwhile).

**v3 endpoints that replace its data.** `POST /slips` (draft), `POST /slips/{id}/selections`, `PATCH /slips/{id}`, `POST /slips/{id}/publish`, `GET /bookmakers`, `GET /fixtures`, `GET /market-types`, `POST /posts`.

**Security notes.** Server validation is authoritative; no client-trusted outcomes.
