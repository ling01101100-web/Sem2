import "./TodoItem.css";

export default function TodoItem({
  id,
  label,
  isCompleted,
  onToggle,
  onDelete,
}) {
  return (
    <li>
      <input
        type="checkbox"
        checked={isCompleted}
        onChange={() => onToggle(id)}
      />
      <span className={isCompleted ? "is-completed" : ""}>{label}</span>
      <input type="button" value="🗑️" onClick={() => onDelete(id)} />
    </li>
  );
}
