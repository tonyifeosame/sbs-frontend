import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StatusBadge } from './StatusBadge';
import { STATUS_STYLES, type CheckState } from './statusStyles';

describe('StatusBadge', () => {
  const cases: [CheckState, string, string][] = [
    ['ok', 'OK', 'text-status-won'],
    ['degraded', 'Degraded', 'text-status-pending'],
    ['not_configured', 'Not configured', 'text-status-void'],
    ['fail', 'Failing', 'text-status-lost'],
  ];
  it.each(cases)('%s has a text label and its status token', (state, label, token) => {
    render(<StatusBadge state={state} />);
    const badge = screen.getByText(label);
    expect(badge.className).toContain(token);
    expect(badge).toHaveAttribute('data-state', state);
  });

  it('uses tokens only, never raw palette classes', () => {
    for (const { className } of Object.values(STATUS_STYLES)) {
      expect(className).not.toMatch(/-(green|red|yellow|gray)-\d+/);
    }
  });
});
