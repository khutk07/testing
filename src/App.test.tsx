import { render, screen } from '@testing-library/react';
import App from './App';
import { test, expect } from 'vitest';

test('renders the agent gallery by default', (): void => {
  render(<App />);
  const titleElement = screen.getByText(/Agent Gallery/i);
  expect(titleElement).toBeInTheDocument();
});
