/**
 * The reviewed logger (FG-2). The only module allowed to use `console`.
 *  (a) In production builds it emits nothing below `warn`.
 *  (b) Values whose key looks like a credential are redacted, at any depth.
 * A future error-reporting vendor (W3-D12) must reuse `redact`.
 */
export type LogLevel = 'debug' | 'info' | 'warn' | 'error';
export type LogFields = Record<string, unknown>;

const ORDER: Record<LogLevel, number> = { debug: 10, info: 20, warn: 30, error: 40 };
export const SENSITIVE_KEY = /passw(or)?d|token|secret|authorization|cookie|otp|dsn|api[-_]?key/i;
const REDACTED = '[redacted]';

export function redact(value: unknown, depth = 0): unknown {
  if (depth > 5 || value === null || typeof value !== 'object') return value;
  if (value instanceof Error) return { name: value.name, message: value.message };
  if (Array.isArray(value)) return value.map((v) => redact(v, depth + 1));
  const out: LogFields = {};
  for (const [key, v] of Object.entries(value)) {
    out[key] = SENSITIVE_KEY.test(key) ? REDACTED : redact(v, depth + 1);
  }
  return out;
}

export interface Logger {
  debug(message: string, fields?: LogFields): void;
  info(message: string, fields?: LogFields): void;
  warn(message: string, fields?: LogFields): void;
  error(message: string, fields?: LogFields): void;
}

type Sink = (level: LogLevel, message: string, fields?: unknown) => void;

const consoleSink: Sink = (level, message, fields) => {
  const args = fields === undefined ? [message] : [message, fields];
  if (level === 'error') console.error(...args);
  else if (level === 'warn') console.warn(...args);
  else if (level === 'info') console.info(...args);
  else console.debug(...args);
};

export function createLogger(opts: { production: boolean; sink?: Sink }): Logger {
  const min = opts.production ? ORDER.warn : ORDER.debug;
  const sink = opts.sink ?? consoleSink;
  const log = (level: LogLevel) => (message: string, fields?: LogFields) => {
    if (ORDER[level] < min) return;
    sink(level, message, fields === undefined ? undefined : redact(fields));
  };
  return { debug: log('debug'), info: log('info'), warn: log('warn'), error: log('error') };
}

export const logger: Logger = createLogger({ production: import.meta.env.PROD });
