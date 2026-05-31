import { render, screen } from '@testing-library/react';
import App from './App';

test('renders LMS portal brand name', () => {
  render(<App />);
  const brandElement = screen.getAllByText(/AI Skills 4 You/i);
  expect(brandElement.length).toBeGreaterThan(0);
});
