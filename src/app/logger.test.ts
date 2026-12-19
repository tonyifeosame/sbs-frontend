import { describe, expect, it, vi } from 'vitest';
import { createLogger, redact } from './logger';

describe('logger (FG-2)', () => {
  it('is silent below warn in production', () => {
    const sink = vi.fn();
    const log = createLogger({ production: true, sink });
    log.debug('d');
    log.info('i');
    expect(sink).not.toHaveBeenCalled();
    log.warn('w');
    log.error('e');
    expect(sink.mock.calls.map((c) => c[0])).toEqual(['warn', 'error']);
  });

  it('logs every level in development', () => {
    const sink = vi.fn();
    const log = createLogger({ production: false, sink });
    log.debug('d');
    log.info('i');
    expect(sink).toHaveBeenCalledTimes(2);
  });

  it('redacts credential-like keys at any depth', () => {
    const sink = vi.fn();
    createLogger({ production: false, sink }).error('failed', {
      password: 'hunter2',
      nested: { accessToken: 'abc', list: [{ Authorization: 'Bearer x' }] },
      apiKey: 'k',
      dsn: 'postgres://u:p@h/db',
      safe: 'visible',
    });
    const fields = JSON.stringify(sink.mock.calls[0]?.[2]);
    for (const secret of ['hunter2', 'abc', 'Bearer x', '"k"', 'postgres://']) {
      expect(fields).not.toContain(secret);
    }
    expect(fields).toContain('visible');
  });

  it('reduces errors to name and message', () => {
    expect(redact({ err: new TypeError('boom') })).toEqual({ err: { name: 'TypeError', message: 'boom' } });
  });
});
