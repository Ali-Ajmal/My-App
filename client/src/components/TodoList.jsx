import TodoItem from './TodoItem.jsx';

export default function TodoList({ todos, loading, ...handlers }) {
  if (loading && !todos.length) return <p className="empty">Loading…</p>;
  if (!todos.length) return <p className="empty">Nothing here. Add a todo above.</p>;

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} {...handlers} />
      ))}
    </ul>
  );
}
