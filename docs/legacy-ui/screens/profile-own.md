# Screen brief: Own profile

| | |
|---|---|
| Legacy source | `legacy/cra-2025/src/Profile.tsx` |
| Treatment | REF → REDESIGN (FD-1) |
| Target phase | Rd 1 (profile, avatar) / Rd 4 (record) |
| Screenshots | None supplied (optional, FD-1.3) |

**Purpose.** Show the signed-in user's profile.

**Layout.** Avatar with a "Change Profile Picture" file input, username, wins and losses counts.

**Fields and states.** Loading, not-logged-in, loaded. Avatar upload calls an endpoint that does not exist.

**Keep.** Header arrangement.

**Change, and why.** Avatar upload via presigned URLs (v3 media), verified record with denominators instead of raw wins/losses, `PATCH /me` for profile edits.

**v3 endpoints that replace its data.** `GET/PATCH /me`, `POST /media/uploads`, `POST /media/{id}/complete`, `GET /users/{username}/stats`.

**Security notes.** Uploads only via presigned URLs with server-side checks; no client-side trust of file type.
