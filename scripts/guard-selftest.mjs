// Guard self-test (Readiness §11.6.1): lint every file in guard-fixtures/ with
// the project ESLint config and assert that each triggers exactly the rule
// named on its first line ("// expect: <rule>" or "// expect: none").
// A configuration change that silently disables a guard rule fails here.
import { ESLint } from 'eslint';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = 'guard-fixtures';
const files = readdirSync(dir).filter((f) => /\.(ts|tsx)$/.test(f));
const eslint = new ESLint({ ignore: false });
let failures = 0;

for (const file of files) {
  const path = join(dir, file);
  const expected = /^\/\/ expect: (\S+)/.exec(readFileSync(path, 'utf8'))?.[1];
  if (!expected) {
    console.error(`FAIL ${path}: missing "// expect: <rule>" header`);
    failures++;
    continue;
  }
  const [result] = await eslint.lintFiles([path]);
  const errors = result.messages.filter((m) => m.severity === 2);
  const rules = new Set(errors.map((m) => m.ruleId));
  const ok = expected === 'none' ? errors.length === 0 : rules.has(expected);
  if (ok) {
    console.log(`ok   ${file} -> ${expected}`);
  } else {
    failures++;
    console.error(`FAIL ${file}: expected ${expected}, got ${[...rules].join(', ') || 'no errors'}`);
    for (const m of errors) console.error(`       ${m.ruleId}: ${m.message}`);
  }
}

if (files.length === 0) {
  console.error('FAIL no guard fixtures found');
  failures++;
}
console.log(`\n${files.length - failures}/${files.length} guard fixtures behaved as expected`);
process.exit(failures === 0 ? 0 : 1);
