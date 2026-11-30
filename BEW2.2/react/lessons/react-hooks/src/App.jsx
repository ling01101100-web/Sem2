import { useState, useEffect } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  // useEffect Dependency Array behaviours
  // No Dependency Array - Effect will run on every re-render, that means no matter what useState variable is being updated, it will run.
  // Empty Dependency Array - Effect will run ONLY on the first load of the component.
  // Dependency Array with useState variable - Effect will run when useState variable value changes, or respective setter function of the useState variable is called

  useEffect(() => {
    document.title = `You clicked ${count} times`;
  }, [count]);

  return (
    <div className="d-flex justify-content-center">
      <p>You clicked {count} times</p>
      <button
        className="btn btn-primary ml-3"
        onClick={() => setCount(count + 1)}
      >
        Click me
      </button>
    </div>
  );
}
