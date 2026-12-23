import { useState, useEffect } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount((prev) => prev + 1);
  };

  const handleDecrement = () => {
    setCount((prev) => prev - 1);
  };

  const handleReset = () => {
    setCount(0);
  };
  useEffect(() => {
    console.log('Component mounted');
  }, []);
  useEffect(() => {
    console.log('Current count:', count);
  }, [count]);
  return (
    <div className="fl-project-workspace">
      <div className="fl-counter-box">
        <span className="fl-counter-label">Current Count</span>
        <div className="fl-counter-value" aria-live="polite">
          {count}
        </div>
        <div className="fl-counter-actions">
          <button
            type="button"
            className="fl-counter-btn fl-counter-btn--dec"
            onClick={handleDecrement}
          >
            − Decrement
          </button>
          <button
            type="button"
            className="fl-counter-btn fl-counter-btn--reset"
            onClick={handleReset}
          >
            Reset
          </button>
          <button
            type="button"
            className="fl-counter-btn fl-counter-btn--inc"
            onClick={handleIncrement}
          >
            + Increment
          </button>
        </div>
      </div>
    </div>
  );
}
function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [minutes, setMinutes] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
    return () => {
      clearInterval(timer);
    };
  }, []);
  return (
    <div className="fl-project-workspace">
      <div className="fl-counter-box">
        <span className="fl-counter-label">TIME</span>
        <div className="fl-counter-value" aria-live="polite">
          {minutes} : {seconds}
        </div>
      </div>
    </div>
  );
}
export default Timer;
