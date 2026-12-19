import type { Plugin } from 'vite';

/**
 * FG-7 (Readiness §11.6.1): fail the production build if any module that must
 * never ship is bundled: test mocks, dev-only tools, test helpers, the legacy
 * quarantine or the guard fixtures. It also fails if the build emits source
 * maps, which would publish the full source (see vite.config.ts).
 */
export const FORBIDDEN_MODULES: readonly RegExp[] = [
  /[\\/]node_modules[\\/](msw|@mswjs|@faker-js|@tanstack[\\/]react-query-devtools)[\\/]/,
  /[\\/]src[\\/]test[\\/]/,
  /[\\/]legacy[\\/]/,
  /[\\/]guard-fixtures[\\/]/,
];

export function findForbiddenModules(moduleIds: Iterable<string>): string[] {
  const hits: string[] = [];
  for (const id of moduleIds) {
    if (FORBIDDEN_MODULES.some((pattern) => pattern.test(id))) hits.push(id);
  }
  return hits;
}

/** Output files that are source maps. */
export function findSourceMaps(fileNames: Iterable<string>): string[] {
  return [...fileNames].filter((name) => name.endsWith('.map'));
}

interface ChunkLike {
  type: string;
  moduleIds?: readonly string[];
  modules?: Record<string, unknown>;
}

export function bundleGuard(): Plugin {
  return {
    name: 'sbs-bundle-guard',
    apply: 'build',
    generateBundle(_options, bundle) {
      const maps = findSourceMaps(Object.keys(bundle));
      if (maps.length > 0) {
        this.error(`sbs-bundle-guard (FG-7): source maps in the production build:\n${maps.join('\n')}`);
      }
      const ids: string[] = [];
      for (const output of Object.values(bundle) as ChunkLike[]) {
        if (output.type !== 'chunk') continue;
        ids.push(...(output.moduleIds ?? Object.keys(output.modules ?? {})));
      }
      if (ids.length === 0) this.error('sbs-bundle-guard: no module ids found; cannot verify the bundle');
      const hits = findForbiddenModules(ids);
      if (hits.length > 0) {
        this.error(
          `sbs-bundle-guard (FG-7): forbidden modules in the production bundle:\n${hits.join('\n')}`,
        );
      }
    },
  };
}
