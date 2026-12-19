import { describe, expect, it } from 'vitest';
import { findForbiddenModules, findSourceMaps } from './bundle-guard';

describe('FG-7 bundle guard', () => {
  it('flags test mocks, dev tools, test helpers, legacy and fixtures', () => {
    const ids = [
      'C:/sbs/sbs-frontend/node_modules/msw/lib/core/index.mjs',
      '/repo/node_modules/@mswjs/interceptors/x.js',
      '/repo/node_modules/@tanstack/react-query-devtools/build/index.js',
      '/repo/src/test/msw/handlers.ts',
      'C:\\repo\\legacy\\cra-2025\\src\\Login.tsx',
      '/repo/guard-fixtures/fg1-localstorage.tsx',
    ];
    expect(findForbiddenModules(ids)).toEqual(ids);
  });
  it('allows production modules', () => {
    expect(
      findForbiddenModules([
        '/repo/src/main.tsx',
        '/repo/src/features/system/SystemStatusPage.tsx',
        '/repo/node_modules/react/index.js',
        '/repo/node_modules/@tanstack/react-query/build/modern/index.js',
      ]),
    ).toEqual([]);
  });
  it('flags source maps in the output', () => {
    expect(
      findSourceMaps([
        'assets/index-abc.js',
        'assets/index-abc.js.map',
        'assets/index-def.css.map',
        'index.html',
      ]),
    ).toEqual(['assets/index-abc.js.map', 'assets/index-def.css.map']);
    expect(findSourceMaps(['assets/index-abc.js', 'index.html'])).toEqual([]);
  });
});
