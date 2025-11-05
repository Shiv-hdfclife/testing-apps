import { useState } from 'react';

export default function CounterApp() {
  const [count, setCount] = useState(0);

  return (
    <div className="p-4 text-center">
      <h1>Counter App</h1>
      <h2 data-testid="count-value">{count}</h2>
      <div className="space-x-2 mt-2">
        <button onClick={() => setCount(count + 1)}>Increment</button>
        <button onClick={() => setCount(count - 1)}>Decrement</button>
      </div>
    </div>
  );
}
