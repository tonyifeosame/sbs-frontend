/**
 * RFC 9457 problem parsing (task 0.13). Only user-safe text reaches the UI:
 * the title of a recognised SBS problem, or a generic message chosen by
 * status. Raw response bodies and exception messages are never shown.
 */
export type ApiErrorKind = 'problem' | 'network' | 'unexpected';

const SBS_PROBLEM_PREFIX = 'urn:sbs:problem:';

const GENERIC: Record<number, string> = {
  400: 'The request could not be understood.',
  401: 'Please sign in to continue.',
  403: 'You do not have access to this.',
  404: 'Not found.',
  413: 'The request is too large.',
  429: 'Too many requests. Please wait a moment and try again.',
  503: 'The service is temporarily unavailable.',
};

export class ApiError extends Error {
  readonly kind: ApiErrorKind;
  readonly status: number | null;
  readonly type: string | null;
  readonly requestId: string | null;

  constructor(
    kind: ApiErrorKind,
    userMessage: string,
    opts: { status?: number | null; type?: string | null; requestId?: string | null } = {},
  ) {
    super(userMessage);
    this.name = 'ApiError';
    this.kind = kind;
    this.status = opts.status ?? null;
    this.type = opts.type ?? null;
    this.requestId = opts.requestId ?? null;
  }

  /** Text that is safe to show to the user. */
  get userMessage(): string {
    return this.message;
  }
}

function genericMessage(status: number): string {
  return (
    GENERIC[status] ??
    (status >= 500 ? 'Something went wrong on our side. Please try again.' : 'The request failed.')
  );
}

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null;

/** Builds an ApiError from an HTTP error response and its (already parsed) body. */
export function problemFromResponse(response: Response, body: unknown): ApiError {
  const status = response.status;
  const contentType = response.headers.get('content-type') ?? '';
  if (contentType.includes('application/problem+json') && isRecord(body)) {
    const type = typeof body.type === 'string' ? body.type : null;
    const title = typeof body.title === 'string' ? body.title : null;
    const requestId = typeof body.request_id === 'string' ? body.request_id : null;
    const trusted = type?.startsWith(SBS_PROBLEM_PREFIX) && title && title.length <= 120;
    return new ApiError('problem', trusted ? title : genericMessage(status), { status, type, requestId });
  }
  return new ApiError('unexpected', genericMessage(status), { status });
}

/** Wraps a thrown fetch failure (offline, DNS, CORS, aborted). */
export function networkError(): ApiError {
  return new ApiError('network', 'Cannot reach the SureBetSlips API. Check your connection and try again.');
}
