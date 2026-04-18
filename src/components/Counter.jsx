import { useState } from "react";
import "./Counter.css";

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="counter-container">
      <h1 className="title">Counter App</h1>

      <div className="counter-box">
        <h2 className="count">{count}</h2>

        <div className="buttons">
          <button onClick={() => setCount(count - 1)} className="btn">
            -
          </button>

          <button onClick={() => setCount(0)} className="btn reset">
            Reset
          </button>

          <button onClick={() => setCount(count + 1)} className="btn">
            +
          </button>
        </div>
      </div>
    </div>
  );
};

export default Counter;