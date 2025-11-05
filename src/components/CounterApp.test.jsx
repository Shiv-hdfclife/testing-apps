import { render, screen, fireEvent } from '@testing-library/react';
import CounterApp from './CounterApp';

test('renders heading', () => {
  render(<CounterApp />);
  expect(screen.getByText(/Counter App/i)).toBeInTheDocument();
});

test('shows initial count 0', () => {
  render(<CounterApp />);
  expect(screen.getByTestId('count-value')).toHaveTextContent('0');
});

test('increments and decrements count', () => {
  render(<CounterApp />);
  const countValue = screen.getByTestId('count-value');
  const incBtn = screen.getByText(/Increment/i);
  const decBtn = screen.getByText(/Decrement/i);

  fireEvent.click(incBtn);
  expect(countValue).toHaveTextContent('1');

  fireEvent.click(decBtn);
  expect(countValue).toHaveTextContent('0');
});
