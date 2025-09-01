// src/ClickCounter.js
import React, { useState } from 'react';
import './ClickCounter.css';

function ClickCounter() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter-container">
      <h2>🖱️ Click Counter</h2>
      <button onClick={() => setCount(count + 1)} className="counter-button">
        Click Me
      </button>
      <p className="counter-display">You clicked {count} times</p>
    </div>
  );
}

export default ClickCounter;