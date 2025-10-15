import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  return (
    <div className="counter-container">
      <h1>Counter App</h1>
      <div className="count-display">
        Count: {count}
      </div>
      <div className="button-container">
        <button className="increment-btn" onClick={increment}>Increment</button>
        <button className="decrement-btn" onClick={decrement}>Decrement</button>
      </div>
    </div>
  );
}

export default Counter;
