import { Component, type ErrorInfo, type ReactNode } from 'react';
import { useRouteError } from 'react-router';
import { logger } from './logger';

function Fallback() {
  return (
    <div role="alert" className="p-6">
      <h1 className="text-xl font-semibold">Something went wrong</h1>
      <p className="mt-2 text-text-muted">
        Please reload the page. If the problem continues, try again later.
      </p>
      <button
        type="button"
        className="mt-4 rounded-control bg-brand px-4 py-2 text-sm font-medium text-on-brand hover:bg-brand-strong"
        onClick={() => window.location.reload()}
      >
        Reload
      </button>
    </div>
  );
}

/** Top-level boundary: logs through the reviewed logger, never shows error details. */
export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  override componentDidCatch(error: Error, info: ErrorInfo) {
    logger.error('render error', { error, componentStack: info.componentStack });
  }

  override render() {
    return this.state.failed ? <Fallback /> : this.props.children;
  }
}

/** Route `errorElement`: errors thrown by route components and loaders. */
export function RouteError() {
  const error = useRouteError();
  logger.error('route error', { error });
  return <Fallback />;
}
