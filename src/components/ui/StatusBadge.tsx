import { STATUS_STYLES, type CheckState } from './statusStyles';

/** Status pill. Always shows a text label, so meaning never depends on colour alone. */
export function StatusBadge({ state }: { state: CheckState }) {
  const style = STATUS_STYLES[state];
  return (
    <span
      className={`inline-block rounded-pill px-3 py-0.5 text-sm font-medium ${style.className}`}
      data-state={state}
    >
      {style.label}
    </span>
  );
}
