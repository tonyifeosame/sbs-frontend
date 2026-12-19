import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { RightRail } from './RightRail';

it('shows only a coming-soon card, no mock content', () => {
  render(<RightRail />);
  const rail = screen.getByRole('complementary', { name: 'Sidebar' });
  expect(rail).toHaveTextContent('Coming soon');
  expect(rail.querySelectorAll('li')).toHaveLength(0);
});
