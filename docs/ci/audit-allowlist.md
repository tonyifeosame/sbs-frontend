# npm audit allowlist

`npm audit --omit=dev --audit-level=high` blocks CI for production
dependencies. Advisories in **dev-only** dependencies are reported by the
non-blocking `audit-dev` job. Each one accepted is listed here with a reason
and a review date. Nothing is silenced in configuration.

| Advisory | Package (dev-only) | Why accepted | Reviewed | Expires |
|---|---|---|---|---|
| — | — | none: `npm audit` reported 0 vulnerabilities on 2026-12-19 | 2026-12-19 | — |
