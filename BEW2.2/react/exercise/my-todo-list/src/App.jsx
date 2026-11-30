import TodoList from "./components/TodoList";
import AddTodoForm from "./components/AddTodoForm";
import { useEffect, useRef, useState } from "react";

export default function App() {
  const [dummyData, setDummyData] = useState([]);
  const ref = useRef(true);

  function onToggle(id) {
    setDummyData((dummyData) =>
      dummyData.map((value) =>
        value.id === id ? { ...value, isCompleted: !value.isCompleted } : value,
      ),
    );
  }
  function onDelete(id) {
    setDummyData((dummyData) => dummyData.filter((value) => value.id !== id));
  }

  function addTodo(label) {
    setDummyData((dummyData) => [
      ...dummyData,
      {
        id:
          dummyData.length === 0 ? 101 : dummyData[dummyData.length - 1].id + 1,
        label,
        isCompleted: false,
      },
    ]);
  }

  useEffect(() => {
    if (ref.current) {
      ref.current = false;
      setDummyData(JSON.parse(localStorage.getItem("todos")));
      return;
    }
    localStorage.setItem("todos", JSON.stringify(dummyData));
  }, [dummyData]);

  return (
    <div>
      <h1>My Todo List</h1>
      <TodoList dummyData={dummyData} onToggle={onToggle} onDelete={onDelete} />
      <AddTodoForm addTodo={addTodo} />
      <button type="button" onClick={() => localStorage.clear()}>
        localStorage.clear
      </button>
    </div>
  );
}
