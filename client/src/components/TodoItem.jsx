import { useState } from 'react';

const formatDate = (d) => new Date(d).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });

export default function TodoItem({ todo, onToggle, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);

  const save = async () => {
    const trimmed = title.trim();
    if (trimmed && trimmed !== todo.title) await onUpdate(todo.id, { title: trimmed });
    else setTitle(todo.title);
    setEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') save();
    if (e.key === 'Escape') {
      setTitle(todo.title);
      setEditing(false);
    }
  };

  const overdue = todo.dueDate && !todo.completed && new Date(todo.dueDate) < new Date();

  return (
    <li className={`todo-item ${todo.completed ? 'is-done' : ''}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo)}
        aria-label={`Mark "${todo.title}" as ${todo.completed ? 'active' : 'completed'}`}
      />

      {editing ? (
        <input
          className="todo-edit"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={save}
          onKeyDown={handleKeyDown}
          autoFocus
        />
      ) : (
        <span className="todo-title" onDoubleClick={() => setEditing(true)} title="Double-click to edit">
          {todo.title}
        </span>
      )}

      <span className={`badge badge-${todo.priority}`}>{todo.priority}</span>
      {todo.dueDate && (
        <span className={`due ${overdue ? 'is-overdue' : ''}`}>{formatDate(todo.dueDate)}</span>
      )}
      <button className="icon-btn" onClick={() => onDelete(todo.id)} aria-label="Delete todo">
        ×
      </button>
    </li>
  );
}
