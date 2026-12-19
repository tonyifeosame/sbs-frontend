import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App', () => {
  it('renders the shell and the home placeholder at /', async () => {
    window.history.pushState({}, '', '/');
    render(<App />);
    expect(await screen.findByText('SureBetSlips is being rebuilt.')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
  });
});
