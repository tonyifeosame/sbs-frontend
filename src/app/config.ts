/**
 * Runtime configuration. The API base URL is the only configurable endpoint
 * (FG-4). Default: same-origin `/api/v1` (W3-D24, provisional).
 */
const DEFAULT_API_BASE_URL = '/api/v1';

export interface AppConfig {
  readonly apiBaseUrl: string;
}

export function resolveConfig(env: { VITE_API_BASE_URL?: string | undefined }): AppConfig {
  const raw = env.VITE_API_BASE_URL?.trim();
  const apiBaseUrl = (raw && raw.length > 0 ? raw : DEFAULT_API_BASE_URL).replace(/\/+$/, '');
  return { apiBaseUrl };
}

export const config: AppConfig = resolveConfig(import.meta.env);
