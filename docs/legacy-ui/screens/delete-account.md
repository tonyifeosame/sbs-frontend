# Screen brief: Delete account

| | |
|---|---|
| Legacy source | `legacy/cra-2025/src/DeleteAccount.jsx` |
| Treatment | REF → REDESIGN (FD-1) |
| Target phase | Rd 5 |
| Screenshots | None supplied (optional, FD-1.3) |

**Purpose.** Let a user delete their account.

**Layout.** "Danger Zone" panel with a password confirmation and a red submit button.

**Fields and states.** The handler is a TODO that shows a fake success message.

**Keep.** Danger-zone layout and emphasis.

**Change, and why.** v3 D-7: `DELETE /me` with a 30-day grace period and cancellation; no fake success.

**v3 endpoints that replace its data.** `DELETE /me`.

**Security notes.** Re-authentication required; never log the password.
