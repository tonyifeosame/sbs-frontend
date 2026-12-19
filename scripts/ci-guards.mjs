// Repository guard checks that ESLint cannot express (Readiness §11.6.1):
//   FG-5 (c)  no package or lock file inside legacy/; no registered legacy
//             asset (by SHA-256) under public/
//   palette   no raw Tailwind palette classes outside src/styles/ (task 0.19:
//             colours come from semantic tokens)
//   spec      api/SOURCE must say "pinned" when --require-pinned is given
//             (the provisional-spec rule, plan §4)
//   deps      package.json has no react-scripts / CRA dependency
// Deliberately NOT a repository-wide grep for "token", "console", "fetch(" or
// "localhost": those produce false positives (design tokens, refetch(), the
// Vite proxy config, documentation).
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const args = new Set(process.argv.slice(2));
const failures = [];
const fail = (check, message) => failures.push(`${check}: ${message}`);

function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, out);
    else out.push(path);
  }
  return out;
}
const rel = (p) => relative('.', p).split(sep).join('/');

// FG-5 (c): the quarantine must not look like a live project.
const LIVE_PROJECT_FILES = new Set([
  'package.json',
  'package-lock.json',
  'yarn.lock',
  'pnpm-lock.yaml',
  'npm-shrinkwrap.json',
]);
for (const file of walk('legacy')) {
  const name = file.split(sep).pop();
  if (LIVE_PROJECT_FILES.has(name)) fail('FG-5(c)', `${rel(file)} must not exist inside the quarantine`);
}

// FG-5 (c): no registered legacy asset is shipped from public/.
const register = existsSync('docs/legacy-ui/asset-register.md')
  ? readFileSync('docs/legacy-ui/asset-register.md', 'utf8')
  : '';
const legacyHashes = new Set(register.match(/\b[0-9a-f]{64}\b/g) ?? []);
if (legacyHashes.size === 0) fail('FG-5(c)', 'docs/legacy-ui/asset-register.md lists no SHA-256 hashes');
for (const file of walk('public')) {
  const hash = createHash('sha256').update(readFileSync(file)).digest('hex');
  if (legacyHashes.has(hash))
    fail('FG-5(c)', `${rel(file)} is a registered legacy asset and must not be shipped`);
}

// Palette: colours come from semantic tokens, not raw Tailwind palette classes.
const PALETTE =
  /\b(?:bg|text|border|ring|fill|stroke|from|via|to|outline|divide|decoration|accent|caret|placeholder|shadow)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}\b/g;
for (const file of walk('src')) {
  if (!/\.(tsx|ts)$/.test(file) || rel(file).startsWith('src/styles/') || /\.test\.tsx?$/.test(file))
    continue;
  const lines = readFileSync(file, 'utf8').split('\n');
  lines.forEach((line, i) => {
    for (const match of line.match(PALETTE) ?? []) {
      fail('palette', `${rel(file)}:${i + 1} uses raw palette class "${match}"; use a semantic token`);
    }
  });
}

// Spec provenance (provisional-spec rule).
if (existsSync('api/SOURCE')) {
  const source = readFileSync('api/SOURCE', 'utf8');
  const status = /^status:\s*(\S+)/m.exec(source)?.[1];
  if (!status) fail('spec', 'api/SOURCE has no status line');
  else if (args.has('--require-pinned') && status !== 'pinned') {
    fail('spec', `api/SOURCE status is "${status}"; Phase 0 exit requires "pinned"`);
  }
} else if (args.has('--require-pinned')) {
  fail('spec', 'api/SOURCE is missing');
}

// No CRA dependencies.
const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
for (const field of ['dependencies', 'devDependencies']) {
  for (const name of Object.keys(pkg[field] ?? {})) {
    if (name === 'react-scripts' || name.startsWith('@craco/'))
      fail('deps', `${name} must not be a dependency`);
  }
}

if (failures.length > 0) {
  console.error(failures.map((f) => `FAIL ${f}`).join('\n'));
  process.exit(1);
}
console.log('ci-guards: all checks passed');
