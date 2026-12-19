import { describe, expect, it } from 'vitest';
import { resolveConfig } from './config';

describe('resolveConfig', () => {
  it('defaults to the same-origin /api/v1 base path', () => {
    expect(resolveConfig({}).apiBaseUrl).toBe('/api/v1');
  });
  it('uses VITE_API_BASE_URL and strips trailing slashes', () => {
    expect(resolveConfig({ VITE_API_BASE_URL: '/api/v1/' }).apiBaseUrl).toBe('/api/v1');
  });
  it('ignores a blank value', () => {
    expect(resolveConfig({ VITE_API_BASE_URL: '  ' }).apiBaseUrl).toBe('/api/v1');
  });
});
