import TodoItem from "./TodoItem";

export default function TodoList({ dummyData, onToggle, onDelete }) {
  return (
    <ul>
      {dummyData.map((value, index) => (
        <TodoItem
          key={index}
          {...value}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
