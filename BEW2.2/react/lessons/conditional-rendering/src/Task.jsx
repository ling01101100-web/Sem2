// return div, input and span
export default function Task({ id, task, isDone, toggleTaskButton }) {
  return (
    <div className="d-flex align-items-center my-2">
      <input
        type="checkbox"
        className="me-3"
        checked={isDone}
        onChange={() => toggleTaskButton(id)}
        readOnly
      />
      <span className={isDone ? "text-decoration-line-through" : ""}>
        {task}
      </span>
    </div>
  );
}
