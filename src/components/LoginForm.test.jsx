import { render, screen, fireEvent } from '@testing-library/react';
import LoginForm from './LoginForm';

test('renders form correctly', () => {
  render(<LoginForm />);
  expect(screen.getByText(/Login Form/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/Email/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/Password/i)).toBeInTheDocument();
});

test('typing works in inputs', () => {
  render(<LoginForm />);
  const emailInput = screen.getByTestId('email-input');
  const passInput = screen.getByTestId('password-input');

  fireEvent.change(emailInput, { target: { value: 'shiv@example.com' } });
  fireEvent.change(passInput, { target: { value: '12345' } });

  expect(emailInput.value).toBe('shiv@example.com');
  expect(passInput.value).toBe('12345');
});

test('shows welcome message after submit', () => {
  render(<LoginForm />);
  const emailInput = screen.getByTestId('email-input');
  const passInput = screen.getByTestId('password-input');
  const button = screen.getByText(/Login/i);

  fireEvent.change(emailInput, { target: { value: 'shiv@example.com' } });
  fireEvent.change(passInput, { target: { value: '12345' } });
  fireEvent.click(button);

  expect(screen.getByTestId('welcome')).toHaveTextContent('Welcome, shiv@example.com');
});
