import { Link } from 'react-router';

/** Text wordmark (FD-1.2): the legacy "SureBetSlips" mark; logo is open (W3-D23). */
export function Wordmark() {
  return (
    <Link
      to="/"
      className="text-2xl font-bold text-brand hover:text-brand-strong"
      aria-label="SureBetSlips home"
    >
      SureBetSlips
    </Link>
  );
}
