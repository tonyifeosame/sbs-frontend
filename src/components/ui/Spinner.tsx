export function Spinner({ label = 'Loading' }: { label?: string }) {
  return (
    <span role="status" aria-label={label} className="inline-flex items-center gap-2 text-text-muted">
      <span
        className="size-4 animate-spin rounded-pill border-2 border-border border-t-brand"
        aria-hidden="true"
      />
      <span className="sr-only">{label}</span>
    </span>
  );
}
