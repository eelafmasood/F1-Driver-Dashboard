import { render, screen } from '@testing-library/react';
import App from './App';

test('renders F1 Driver Dashboard', () => {
  render(<App />);
  const titleElement = screen.getByText(/F1 Driver Dashboard/i);
  expect(titleElement).toBeInTheDocument();
});
