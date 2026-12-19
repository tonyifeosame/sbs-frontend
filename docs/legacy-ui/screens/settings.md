# Screen brief: Settings hub and sub-pages

| | |
|---|---|
| Legacy source | `legacy/cra-2025/src/SettingsPage.jsx`, `legacy/cra-2025/src/AccountSettings.jsx`, `legacy/cra-2025/src/ProfileSettings.jsx`, `legacy/cra-2025/src/NotificationsSettings.jsx`, `legacy/cra-2025/src/PrivacySettings.jsx`, `legacy/cra-2025/src/FeedSettings.jsx`, `legacy/cra-2025/src/SecuritySettings.jsx`, `legacy/cra-2025/src/PunditToolsSettings.jsx`, `legacy/cra-2025/src/WalletSettings.jsx`, `legacy/cra-2025/src/AIPersonalizationSettings.jsx` |
| Treatment | REF → REDESIGN (FD-1) |
| Target phase | Per phase (see change) |
| Screenshots | None supplied (optional, FD-1.3) |

**Purpose.** Account and preference settings.

**Layout.** A settings menu with grouped sections and an "Advanced" group, rendering sub-pages in a nested route. `AccountSettings` has change-email and change-password forms.

**Fields and states.** Most sub-pages are placeholders. `AccountSettings` placeholder handlers **log passwords to the console** (S12).

**Keep.** Section structure and navigation pattern; account form layout.

**Change, and why.** Each sub-page in its phase: account and security Rd 1; feed Rd 3; privacy Rd 3/Rd 5; notifications Rd 3/Rd 6; creator tools Rd 6; "Wallet / Payments" becomes **payouts** in Rd 7 (SBS takes no deposits, v3 A12); AI personalisation becomes the v3 personalisation toggles in Rd 7.

**v3 endpoints that replace its data.** `GET/PATCH /me`, `POST /auth/email/change`, `GET /me/sessions`, `DELETE /me/sessions/{id}`, `GET/PUT /me/feed/settings`, `GET /me/earnings`, `POST /me/payouts`.

**Security notes.** Never log credentials (FG-2). Password changes require re-authentication server-side.
