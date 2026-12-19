// Drift check (task 0.13): fails if api/openapi.yaml does not match the
// sha256 recorded in api/SOURCE, or if src/api/schema.d.ts is not exactly
// what openapi-typescript generates from it.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const failures = [];
const spec = readFileSync('api/openapi.yaml');
const source = readFileSync('api/SOURCE', 'utf8');
const recorded = /^sha256:\s*([0-9a-f]{64})$/m.exec(source)?.[1];
const actual = createHash('sha256').update(spec).digest('hex');
if (recorded !== actual) {
  failures.push(
    `api/openapi.yaml sha256 ${actual} does not match api/SOURCE (${recorded ?? 'missing'}); run api:sync`,
  );
}

const dir = mkdtempSync(join(tmpdir(), 'sbs-api-check-'));
try {
  const out = join(dir, 'schema.d.ts');
  execFileSync(
    process.execPath,
    ['node_modules/openapi-typescript/bin/cli.js', 'api/openapi.yaml', '-o', out],
    {
      stdio: 'pipe',
    },
  );
  const normalise = (s) => s.replace(/\r\n/g, '\n');
  if (normalise(readFileSync(out, 'utf8')) !== normalise(readFileSync('src/api/schema.d.ts', 'utf8'))) {
    failures.push('src/api/schema.d.ts is out of date; run npm run api:gen');
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}

const status = /^status:\s*(\S+)/m.exec(source)?.[1];
if (failures.length) {
  for (const f of failures) console.error(`api:check: ${f}`);
  process.exit(1);
}
console.log(`api:check: spec and generated types are in sync (source status: ${status})`);
