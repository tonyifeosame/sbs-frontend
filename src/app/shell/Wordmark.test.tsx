import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { expect, it } from 'vitest';
import { Wordmark } from './Wordmark';

it('has accessible text and links home', () => {
  render(
    <MemoryRouter>
      <Wordmark />
    </MemoryRouter>,
  );
  const link = screen.getByRole('link', { name: 'SureBetSlips home' });
  expect(link).toHaveTextContent('SureBetSlips');
  expect(link).toHaveAttribute('href', '/');
  expect(link.className).toContain('text-brand');
});
