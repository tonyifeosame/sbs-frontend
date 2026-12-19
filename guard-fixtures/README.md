# Guard fixtures

Deliberately bad files used only by `npm run guards:selftest`. Each one must
trigger the guard rule named in its first line. They are excluded from the
normal lint, type-check, test run, Tailwind scan and bundle (FG-7).
