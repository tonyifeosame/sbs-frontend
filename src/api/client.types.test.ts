import { describe, expect, it } from 'vitest';
import { apiClient } from './client';

// Type-level test (checked by `tsc -b`): the client accepts only paths that
// exist in the generated schema. If an unknown path compiled, the expect-error
// directive below would itself fail the type check.
function typeChecks() {
  void apiClient.GET('/readyz');
  void apiClient.GET('/healthz');
  // @ts-expect-error '/unknown' is not a path in api/openapi.yaml
  void apiClient.GET('/unknown');
}

describe('apiClient', () => {
  it('exposes typed request methods', () => {
    expect(typeof typeChecks).toBe('function');
    expect(typeof apiClient.GET).toBe('function');
  });
});
