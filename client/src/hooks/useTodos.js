import { useCallback, useEffect, useState } from 'react';
import { todosApi } from '../api/todos.js';

export function useTodos(status) {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await todosApi.list({ status, limit: 100 });
      setTodos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [status]);

  useEffect(() => {
    load();
  }, [load]);

  // Runs a mutation and surfaces its error; reloads so the list matches the server and current filter.
  const mutate = useCallback(
    async (fn) => {
      try {
        setError(null);
        await fn();
        await load();
      } catch (err) {
        setError(err.message);
      }
    },
    [load],
  );

  return {
    todos,
    loading,
    error,
    addTodo: (data) => mutate(() => todosApi.create(data)),
    toggleTodo: (todo) => mutate(() => todosApi.update(todo.id, { completed: !todo.completed })),
    updateTodo: (id, data) => mutate(() => todosApi.update(id, data)),
    deleteTodo: (id) => mutate(() => todosApi.remove(id)),
    clearCompleted: () => mutate(() => todosApi.clearCompleted()),
  };
}
