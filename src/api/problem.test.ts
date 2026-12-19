import { describe, expect, it } from 'vitest';
import { ApiError, networkError, problemFromResponse } from './problem';

const response = (status: number, contentType: string) =>
  new Response(null, { status, headers: { 'content-type': contentType } });

describe('problemFromResponse', () => {
  it('uses the title of a recognised SBS problem', () => {
    const err = problemFromResponse(response(429, 'application/problem+json'), {
      type: 'urn:sbs:problem:rate-limited',
      title: 'Too many requests',
      status: 429,
      request_id: 'r-1',
    });
    expect(err).toBeInstanceOf(ApiError);
    expect(err.kind).toBe('problem');
    expect(err.userMessage).toBe('Too many requests');
    expect(err.requestId).toBe('r-1');
    expect(err.status).toBe(429);
  });

  it('never shows text from an unrecognised problem type', () => {
    const err = problemFromResponse(response(500, 'application/problem+json'), {
      type: 'about:blank',
      title: 'pq: relation "users" does not exist at 10.0.0.5',
    });
    expect(err.userMessage).not.toContain('pq:');
    expect(err.userMessage).toMatch(/went wrong/);
  });

  it('handles a non-JSON body with a generic message', () => {
    const err = problemFromResponse(response(502, 'text/html'), '<html>Bad gateway</html>');
    expect(err.kind).toBe('unexpected');
    expect(err.userMessage).not.toContain('html');
  });

  it('describes a network failure without technical detail', () => {
    const err = networkError();
    expect(err.kind).toBe('network');
    expect(err.status).toBeNull();
    expect(err.userMessage).toMatch(/Cannot reach/);
  });
});
