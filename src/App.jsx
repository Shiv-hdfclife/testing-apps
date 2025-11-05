import CounterApp from './components/CounterApp';
import LoginForm from './components/LoginForm';
import TodoApp from './components/TodoApp';

export default function App() {
  return (
    <div className="p-6 space-y-8">
      <CounterApp />
      <hr />
      <LoginForm />
      <hr />
      <TodoApp />
    </div>
  );
}
