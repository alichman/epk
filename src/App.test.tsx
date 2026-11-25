import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

test('renders the bio page by default', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Andrew Lichmanov' })).toBeInTheDocument();
});

test('navigates between pages', async () => {
  render(<App />);
  await userEvent.click(screen.getByRole('button', { name: 'Assets' }));
  expect(screen.getByRole('heading', { name: 'Stage Plot' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Assets' })).toHaveAttribute('aria-current', 'page');
  await userEvent.click(screen.getByRole('button', { name: 'Gallery' }));
  expect(screen.getByRole('heading', { name: 'Gallery' })).toBeInTheDocument();
});
