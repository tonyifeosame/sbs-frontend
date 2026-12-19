# Screen brief: Subscriptions

| | |
|---|---|
| Legacy source | `legacy/cra-2025/src/Subscriptions.tsx`, `legacy/cra-2025/src/SubscriptionPage.jsx` |
| Treatment | REF → REDESIGN (FD-1) |
| Target phase | Rd 6 |
| Screenshots | None supplied (optional, FD-1.3) |

**Purpose.** Manage and buy tipster subscriptions.

**Layout.** `Subscriptions.tsx`: list of active subscriptions (from `mockSubscriptions`) with Manage buttons and a "Discover Punters" link. `SubscriptionPage.jsx` (dead): tier cards Basic/VIP/Platinum, a benefits list, a payment-method section naming providers, recurring-billing and refund copy.

**Fields and states.** Loading, not logged in, empty, list (all mock).

**Keep.** Tier-card layout and benefit-list presentation as UX ideas.

**Change, and why.** Plans and prices come from the API; tier names, prices and payment providers in the legacy copy are **not** decisions (U-13, U-34, LR-9, LR-12 open). Teasers for unentitled viewers.

**v3 endpoints that replace its data.** `GET /tipsters/{username}/plans`, `POST /subscriptions`, `GET /me/subscriptions`, `POST /subscriptions/{id}/cancel`.

**Security notes.** No mock subscriptions or fake payment flows in production (FD-1).
