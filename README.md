# SureBetSlips frontend

The web app for SureBetSlips (SBS), a sports-prediction social network and
tipster marketplace for Nigerian football fans. It is a single-page app built
with React 19, TypeScript 5, Vite, Tailwind CSS 4, React Router 7 and TanStack
Query. It talks to the [backend](https://github.com/tonyifeosame/sbs-backend)
only through a client generated from the backend's OpenAPI document.

## Status: WS-03 Phase 0 (foundations)

Phase 0 is a **foundation and shell only**: no product screen is built yet.

**Routes.** Exactly three exist (guard FG-6):

- `/`: a placeholder;
- `/status`: System Status, the only working feature (it shows the API's
  readiness checks, version and commit);
- `*`: not found.

**Other parts of the foundation:**

- the three-column shell, using provisional design tokens;
- the generated API client;
- the guard rules FG-0 to FG-8;
- the CI workflow (written; it runs only after the branch is pushed, AP-3).

## Quick start

Requirements: Node 24 (`.nvmrc`) and npm 11.

```sh
npm ci
npm run dev            # http://127.0.0.1:5173 (proxy /api -> http://127.0.0.1:8081)
npm test -- --run
npm run build
```

The dev server forwards `/api` to the backend API on `127.0.0.1:8081`. Start it
from `sbs-backend` with `go tool task run:api`. Without a database,
`/status` shows **Not ready** with every check `Not configured`. Turning it
green needs the database bootstrap, which is approval AP-6 (see
`sbs-backend/docs/runbooks/database-bootstrap.md`).

| Script                                               | Purpose                                                                                                                                                                                        |
| ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `lint`, `typecheck`, `test`, `build`, `format:check` | The usual checks. `build` includes the FG-7 bundle guard, which also fails if source maps are emitted (production builds have none until an error-reporting vendor, W3-D12, needs hidden maps) |
| `guards:selftest`                                    | Proves that every guard rule fires on its fixture in `guard-fixtures/`                                                                                                                         |
| `guards:ci`                                          | FG-5 (c), the palette-class ban and spec provenance (`--require-pinned` at Phase 0 exit)                                                                                                       |
| `tokens:contrast`                                    | WCAG AA contrast of every text token pair                                                                                                                                                      |
| `api:sync -- <backend-ref>`                          | Copies `openapi.yaml` from `../sbs-backend` and records `api/SOURCE`                                                                                                                           |
| `api:gen` / `api:check`                              | Regenerate `src/api/schema.d.ts` / fail on drift                                                                                                                                               |

## Layout

```
src/app/            bootstrap, providers, router, ErrorBoundary, logger, config, shell/
src/api/            generated schema.d.ts, client.ts (the only fetch), problem.ts
src/features/       system/ (System Status), home/, errors/
src/components/ui/  primitives used by Phase 0 screens only
src/styles/         tokens.css (semantic, provisional), index.css
src/test/           setup and MSW handlers (tests only)
api/                pinned copy of the backend OpenAPI document + SOURCE
buildtools/         FG-7 bundle guard (Vite plugin)
guard-fixtures/     deliberately bad files for the guard self-test
legacy/cra-2025/    QUARANTINED legacy CRA app: reference only, never imported or built
docs/legacy-ui/     reference pack: inventory, screen briefs, asset register, tokens
docs/adr/           decisions
```

## Hybrid approach

Owner decision FD-1 is to **preserve** the visual identity and useful screens,
and to **redesign** what doesn't fit. ([ADR 0001](docs/adr/0001-hybrid-frontend.md)
records it.)

**What was preserved:**

- The whole legacy CRA source tree, moved with `git mv` (history kept) to
  `legacy/cra-2025/`, together with the bookmaker logo files.
- The recognisable visual elements, as semantic design tokens:
  - the wordmark;
  - the blue/indigo direction (provisional);
  - grey neutrals and status colours;
  - radii, card styling and the three-column layout.

**Where the references live:**

- `docs/legacy-ui/inventory.md` lists every legacy file with its treatment.
- `docs/legacy-ui/screens/` has one brief per legacy screen.
- `docs/legacy-ui/design-tokens.md` maps each legacy class to a token and a value.
- `docs/legacy-ui/asset-register.md` lists the legacy assets with their hashes;
  none is shipped.
- `docs/legacy-ui/phase0-visual-review.md` compares the new shell with the
  legacy one.

**Rules:**

- **Legacy code is never imported, built, linted or shipped.** Guard FG-5
  enforces this: the import ban, the tsconfig, ESLint, Vitest and Tailwind
  exclusions, no package files in the quarantine, and no registered asset in
  `public/`.
- New screens are redesigned from the references, from Rd 1 onwards.
- The quarantine and the reference pack stay until the owner approves their
  removal (FD-1.1, AP-11).
- Never carried forward:
  - tokens in web storage;
  - the `/debug` page;
  - password logging;
  - mock data in production flows.

## History

- `legacy-baseline-2025`: annotated local tag on `9452ee0`, the state of `main`
  before the WS-03 rebuild. It never moves.
- Phase 0 work happens on the branch `ws03/phase0-foundations`.
- The former README is at `legacy/cra-2025/README.legacy.md`.
