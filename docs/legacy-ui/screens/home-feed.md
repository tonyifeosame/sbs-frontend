# Screen brief: Home / feed

| | |
|---|---|
| Legacy source | `legacy/cra-2025/src/Home.tsx`, `legacy/cra-2025/src/SlipCard.jsx` |
| Treatment | REF → REDESIGN (FD-1) |
| Target phase | Rd 3 |
| Screenshots | None supplied (optional, FD-1.3) |

**Purpose.** The main timeline.

**Layout.** Sticky translucent header ("Home") with two tabs, For You and Following (active tab underlined in brand blue); a composer prompt row (avatar + rounded "What's happening?" pill); then post rows separated by borders: avatar, name, verified tick, description, optional image, status pill. `SlipCard` shows platform, description, odds, stake in ₦, booking code, status pill (won/lost/pending colours), like and comment counts as emoji.

**Fields and states.** Loading, error (raw text), list. No empty state, no pagination.

**Keep.** Tab header, row anatomy, composer prompt, card anatomy, status pill colours (as tokens).

**Change, and why.** Calls a non-existent `/betslips` endpoint and crashes for logged-in users (M4, M5). Status is self-reported; v3 requires server-rendered verified/claimed labels (U-2, A11). Stake shown in ₦ implies money; v3 labels claimed values. Emoji icons replaced by an icon set. Cursor pagination, reason codes and empty states per v3 §13.15.

**v3 endpoints that replace its data.** `GET /feed/for-you?cursor=`, `GET /feed/following?order=latest&cursor=`, `GET /feed/following/new-count?since_cursor=`, `PUT/DELETE /posts/{id}/like`.

**Security notes.** No mock posts in production; all data through the generated client (FG-4).
