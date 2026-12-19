# Screen brief: Login

| | |
|---|---|
| Legacy source | `legacy/cra-2025/src/Login.tsx` |
| Treatment | REF → REDESIGN (FD-1) |
| Target phase | Rd 1 |
| Screenshots | None supplied (optional, FD-1.3) |

**Purpose.** Sign in an existing user.

**Layout.** Single centred card with the heading "Login", two stacked inputs and a full-width submit button; a show/hide password toggle beside the password field; error text above the button.

**Fields and states.** Username (text), password (with visibility toggle), submit. States: idle, submitting, error (raw server text). No loading indicator, no lockout or rate-limit message.

**Keep.** Card layout, field order, the show-password toggle, error placement.

**Change, and why.** Labels are not associated with their inputs (accessibility). The token is stored in `localStorage` through `AuthContext` (anti-pattern). Errors show raw server text. Rd 1 uses v3 auth: in-memory access token plus rotating HttpOnly refresh cookie, problem+json errors mapped to user-safe messages, rate-limit and lockout states, MFA step for staff.

**v3 endpoints that replace its data.** `POST /auth/login`, `POST /auth/refresh`, `POST /auth/logout`.

**Security notes.** Never store tokens in web storage (FG-1). Never log the password (FG-2). No token display anywhere (FG-6).
