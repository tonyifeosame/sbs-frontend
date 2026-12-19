/** Check states and their token styles (StatusBadge). Labels make meaning independent of colour. */
export type CheckState = 'ok' | 'degraded' | 'not_configured' | 'fail';

export const STATUS_STYLES: Record<CheckState, { label: string; className: string }> = {
  ok: { label: 'OK', className: 'bg-status-won-bg text-status-won' },
  degraded: { label: 'Degraded', className: 'bg-status-pending-bg text-status-pending' },
  not_configured: { label: 'Not configured', className: 'bg-status-void-bg text-status-void' },
  fail: { label: 'Failing', className: 'bg-status-lost-bg text-status-lost' },
};
