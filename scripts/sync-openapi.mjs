// Copies the backend OpenAPI document into api/openapi.yaml and records its
// provenance in api/SOURCE (W3-D6, provisional: pinned copy + drift check).
//
//   npm run api:sync -- <git-ref> [--from <path-to-sbs-backend>]   (default ../sbs-backend)
//   npm run api:sync -- <git-ref> --remote                           (GitHub raw URL)
//
// status in api/SOURCE:
//   pinned       the commit is on the backend's main branch
//   provisional  the commit is not (yet) on main: the provisional-spec rule
//                (plan §4) applies until the backend change is merged
// After syncing, run `npm run api:gen` to regenerate src/api/schema.d.ts.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const REPO = 'github.com/tonyifeosame/sbs-backend';
const args = process.argv.slice(2);
const ref = args.find((a) => !a.startsWith('--'));
if (!ref) {
  console.error('usage: npm run api:sync -- <git-ref> [--from ../sbs-backend | --remote]');
  process.exit(2);
}
const remote = args.includes('--remote');
const fromIndex = args.indexOf('--from');
const backend = resolve(fromIndex >= 0 ? args[fromIndex + 1] : '../sbs-backend');

const git = (...a) => execFileSync('git', ['-C', backend, ...a], { encoding: 'utf8' }).trim();

let spec;
let commit;
let status;
if (remote) {
  if (!/^[0-9a-f]{40}$/.test(ref)) {
    console.error('--remote needs a full 40-character commit SHA, so the copy is reproducible');
    process.exit(2);
  }
  const url = `https://raw.githubusercontent.com/tonyifeosame/sbs-backend/${ref}/api/openapi.yaml`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`GET ${url}: ${res.status}`);
  spec = await res.text();
  commit = ref;
  status = 'pinned'; // a commit published on GitHub; confirm it is on main before Phase 0 exit
} else {
  commit = git('rev-parse', '--verify', `${ref}^{commit}`);
  spec = git('show', `${commit}:api/openapi.yaml`) + '\n';
  const onMain = ['main', 'origin/main'].some((branch) => {
    try {
      git('merge-base', '--is-ancestor', commit, branch);
      return true;
    } catch {
      return false;
    }
  });
  status = onMain ? 'pinned' : 'provisional';
}

const sha256 = createHash('sha256').update(spec).digest('hex');
writeFileSync('api/openapi.yaml', spec);
writeFileSync(
  'api/SOURCE',
  [
    `status: ${status}`,
    `repository: ${REPO}`,
    `ref: ${ref}`,
    `commit: ${commit}`,
    `path: api/openapi.yaml`,
    `sha256: ${sha256}`,
    '',
  ].join('\n'),
);
console.log(`api:sync: ${status} copy of ${REPO}@${commit.slice(0, 12)} (sha256 ${sha256.slice(0, 12)})`);
if (status === 'provisional') {
  console.log('api:sync: the commit is not on the backend main branch yet; re-sync after it merges.');
}
