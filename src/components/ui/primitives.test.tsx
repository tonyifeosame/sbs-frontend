import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button } from './Button';
import { Card } from './Card';
import { Spinner } from './Spinner';

describe('primitives', () => {
  it('Button defaults to type=button and calls onClick', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Refresh</Button>);
    const button = screen.getByRole('button', { name: 'Refresh' });
    expect(button).toHaveAttribute('type', 'button');
    expect(button.className).toContain('bg-brand');
    await userEvent.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('Button secondary variant and disabled state', () => {
    render(
      <Button variant="secondary" disabled>
        Wait
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Wait' });
    expect(button).toBeDisabled();
    expect(button.className).toContain('bg-surface');
  });

  it('Card renders children on the surface token', () => {
    render(<Card>inside</Card>);
    expect(screen.getByText('inside').className).toContain('bg-surface');
  });

  it('Spinner is announced as a status with a label', () => {
    render(<Spinner label="Checking" />);
    expect(screen.getByRole('status', { name: 'Checking' })).toBeInTheDocument();
  });
});
