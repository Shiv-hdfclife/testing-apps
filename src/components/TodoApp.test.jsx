import { render, screen, fireEvent } from '@testing-library/react';
import TodoApp from './TodoApp';

test('renders input and button', () => {
  render(<TodoApp />);
  expect(screen.getByPlaceholderText(/Enter todo/i)).toBeInTheDocument();
  expect(screen.getByText(/Add/i)).toBeInTheDocument();
});

test('adding a todo updates list', () => {
  render(<TodoApp />);
  const input = screen.getByTestId('todo-input');
  const addBtn = screen.getByText(/Add/i);

  fireEvent.change(input, { target: { value: 'Learn React' } });
  fireEvent.click(addBtn);

  expect(screen.getByText(/Learn React/i)).toBeInTheDocument();
});

test('deleting a todo removes it from list', () => {
  render(<TodoApp />);
  const input = screen.getByTestId('todo-input');
  const addBtn = screen.getByText(/Add/i);

  fireEvent.change(input, { target: { value: 'Test Deletion' } });
  fireEvent.click(addBtn);

  const deleteBtn = screen.getByText(/Delete/i);
  fireEvent.click(deleteBtn);

  expect(screen.queryByText(/Test Deletion/i)).not.toBeInTheDocument();
});
