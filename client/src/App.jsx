import { useState } from 'react';
import { useTodos } from './hooks/useTodos.js';
import TodoForm from './components/TodoForm.jsx';
import TodoList from './components/TodoList.jsx';
import TodoFilters from './components/TodoFilters.jsx';

export default function App() {
  const [status, setStatus] = useState('all');
  const { todos, loading, error, addTodo, toggleTodo, updateTodo, deleteTodo, clearCompleted } =
    useTodos(status);

  return (
    <main className="container">
      <header>
        <h1>Todos</h1>
      </header>

      <section className="card">
        <TodoForm onSubmit={addTodo} />
        {error && <p className="error" role="alert">{error}</p>}
        <TodoList
          todos={todos}
          loading={loading}
          onToggle={toggleTodo}
          onUpdate={updateTodo}
          onDelete={deleteTodo}
        />
        <TodoFilters
          value={status}
          onChange={setStatus}
          count={todos.length}
          onClearCompleted={clearCompleted}
        />
      </section>
    </main>
  );
}
