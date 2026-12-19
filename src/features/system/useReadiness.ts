import { useQuery } from '@tanstack/react-query';
import { apiClient, type ApiClient, type Schemas } from '../../api/client';
import { ApiError, networkError, problemFromResponse } from '../../api/problem';

export type CheckName = 'database' | 'redis' | 'objectstore';
export type CheckState = Schemas['CheckStatus'];
export const CHECK_NAMES: readonly CheckName[] = ['database', 'redis', 'objectstore'];

/**
 * The fields System Status may show (FG-8). Values are copied field by field
 * from the responses; anything else the API returns is dropped here.
 */
export interface SystemStatus {
  ready: boolean;
  checks: Record<CheckName, CheckState> | null;
  /** problem+json title of a 503 (user-safe). */
  notReadyTitle: string | null;
  version: string | null;
  commit: string | null;
}

const CHECK_STATES: readonly CheckState[] = ['ok', 'degraded', 'not_configured', 'fail'];

function pickChecks(raw: unknown): Record<CheckName, CheckState> | null {
  if (typeof raw !== 'object' || raw === null) return null;
  const source = raw as Record<string, unknown>;
  const out = {} as Record<CheckName, CheckState>;
  for (const name of CHECK_NAMES) {
    const value = source[name];
    out[name] = CHECK_STATES.includes(value as CheckState) ? (value as CheckState) : 'fail';
  }
  return out;
}

async function call<T>(request: () => Promise<T>): Promise<T> {
  try {
    return await request();
  } catch {
    throw networkError();
  }
}

export async function fetchSystemStatus(client: ApiClient = apiClient): Promise<SystemStatus> {
  const [ready, health] = await Promise.all([
    call(() => client.GET('/readyz')),
    call(() => client.GET('/healthz')),
  ]);

  const status: SystemStatus = {
    ready: false,
    checks: null,
    notReadyTitle: null,
    version: null,
    commit: null,
  };
  if (health.data) {
    status.version = typeof health.data.version === 'string' ? health.data.version : null;
    status.commit = typeof health.data.commit === 'string' ? health.data.commit : null;
  }
  if (ready.data) {
    status.ready = ready.data.status === 'ready';
    status.checks = pickChecks(ready.data.checks);
    return status;
  }
  if (ready.response.status === 503 && ready.error) {
    const problem = problemFromResponse(ready.response, ready.error);
    status.notReadyTitle = problem.userMessage;
    status.checks = pickChecks((ready.error as { checks?: unknown }).checks);
    return status;
  }
  throw problemFromResponse(ready.response, ready.error);
}

export const readinessQueryKey = ['system', 'status'] as const;

/** TanStack Query hook for System Status (/readyz + /healthz). */
export function useReadiness(client: ApiClient = apiClient) {
  return useQuery<SystemStatus, ApiError>({
    queryKey: readinessQueryKey,
    queryFn: () => fetchSystemStatus(client),
    retry: false,
    refetchOnWindowFocus: false,
  });
}
