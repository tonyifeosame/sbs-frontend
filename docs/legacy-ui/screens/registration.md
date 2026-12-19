# Screen brief: Registration

| | |
|---|---|
| Legacy source | `legacy/cra-2025/src/Register.tsx` |
| Treatment | REF → REDESIGN (FD-1) |
| Target phase | Rd 1 |
| Screenshots | None supplied (optional, FD-1.3) |

**Purpose.** Create an account.

**Layout.** Single card with a long vertical form and a submit button.

**Fields and states.** Username, full name, email, phone number, password + confirm, date of birth, gender (optional select: Male/Female/Other), country, state/city. The legacy backend kept only username, email and password; all other fields were silently dropped.

**Keep.** Field grouping and the date-of-birth field (U-9 confirmed: 18+, DOB collected at registration).

**Change, and why.** Data minimisation: phone, gender, country and state are collected only if v3 or the PO require them. Add 18+ validation, email verification, password policy (U-27), CAPTCHA (U-10, vendor open), accessible labels and inline validation from problem+json `errors[]`.

**v3 endpoints that replace its data.** `POST /auth/register`, `POST /auth/verify-email`.

**Security notes.** No password logging; no credentials in URLs; no web-storage tokens.
