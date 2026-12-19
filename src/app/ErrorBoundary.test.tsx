import { render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { ErrorBoundary } from './ErrorBoundary';

it('renders the fallback when a child throws, without the error text', () => {
  const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
  function Boom(): never {
    throw new Error('secret stack detail');
  }
  render(
    <ErrorBoundary>
      <Boom />
    </ErrorBoundary>,
  );
  expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong');
  expect(screen.queryByText(/secret stack detail/)).not.toBeInTheDocument();
  errorSpy.mockRestore();
});
