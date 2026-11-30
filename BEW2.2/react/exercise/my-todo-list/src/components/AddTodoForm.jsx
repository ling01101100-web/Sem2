import { useState } from "react";

export default function AddTodoForm({ addTodo }) {
  const [label, setlabel] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!label.trim()) return;

    addTodo(label);
    setlabel("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={label}
        onChange={(event) => setlabel(event.target.value)}
      />
      <button>Add</button>
    </form>
  );
}
