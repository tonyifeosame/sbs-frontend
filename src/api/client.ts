/**
 * The only way the SPA talks to the API (FG-4). Generated types come from the
 * pinned copy of the backend spec (api/openapi.yaml -> src/api/schema.d.ts).
 * `credentials: 'include'` is ready for the Rd 1 refresh cookie; there is no
 * auth interceptor yet.
 */
import createClient from 'openapi-fetch';
import { config } from '../app/config';
import type { components, paths } from './schema';

export const apiClient = createClient<paths>({
  baseUrl: config.apiBaseUrl,
  credentials: 'include',
  // Resolve fetch at call time, not import time, so test interceptors (MSW)
  // and polyfills installed later are honoured.
  fetch: (request) => globalThis.fetch(request),
});

export type Schemas = components['schemas'];
export type ApiClient = typeof apiClient;
