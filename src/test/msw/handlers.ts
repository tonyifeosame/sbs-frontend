/** MSW handlers for tests only (FG-3: never imported by production code). */
import { http, HttpResponse, type JsonBodyType } from 'msw';
import type { components } from '../../api/schema';
import { config } from '../../app/config';

type Schemas = components['schemas'];
export const api = (path: string) => `${config.apiBaseUrl}${path}`;

export const fixtures = {
  health: { status: 'ok', version: 'v0.0.0-test', commit: 'abc123def456' } satisfies Schemas['Health'],
  ready: {
    status: 'ready',
    checks: { database: 'ok', redis: 'ok', objectstore: 'not_configured' },
  } satisfies Schemas['Readiness'],
  notReady: {
    type: 'urn:sbs:problem:not-ready',
    title: 'Service not ready',
    status: 503,
    detail: 'One or more required dependencies are unavailable.',
    instance: '/api/v1/readyz',
    request_id: 'req-test',
    checks: { database: 'fail', redis: 'degraded', objectstore: 'ok' },
  } satisfies Schemas['NotReadyProblem'],
  allNotConfigured: {
    type: 'urn:sbs:problem:not-ready',
    title: 'Service not ready',
    status: 503,
    checks: { database: 'not_configured', redis: 'not_configured', objectstore: 'not_configured' },
  } satisfies Schemas['NotReadyProblem'],
};

const problemJson = { headers: { 'Content-Type': 'application/problem+json' } };

export const handlers = {
  health: () => http.get(api('/healthz'), () => HttpResponse.json(fixtures.health)),
  ready: () => http.get(api('/readyz'), () => HttpResponse.json(fixtures.ready)),
  notReady: (body: Schemas['NotReadyProblem'] = fixtures.notReady) =>
    http.get(api('/readyz'), () => HttpResponse.json(body, { status: 503, ...problemJson })),
  readyRaw: (body: JsonBodyType) => http.get(api('/readyz'), () => HttpResponse.json(body)),
  healthRaw: (body: JsonBodyType) => http.get(api('/healthz'), () => HttpResponse.json(body)),
  networkError: () => [
    http.get(api('/readyz'), () => HttpResponse.error()),
    http.get(api('/healthz'), () => HttpResponse.error()),
  ],
};

export const defaultHandlers = [handlers.health(), handlers.ready()];
