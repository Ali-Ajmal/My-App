import { useState } from 'react';

const initial = { title: '', priority: 'medium', dueDate: '' };

export default function TodoForm({ onSubmit }) {
  const [form, setForm] = useState(initial);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setSubmitting(true);
    await onSubmit({
      title: form.title.trim(),
      priority: form.priority,
      dueDate: form.dueDate || null,
    });
    setSubmitting(false);
    setForm(initial);
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="What needs to be done?"
        maxLength={200}
        aria-label="Todo title"
        autoFocus
      />
      <select name="priority" value={form.priority} onChange={handleChange} aria-label="Priority">
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <input type="date" name="dueDate" value={form.dueDate} onChange={handleChange} aria-label="Due date" />
      <button type="submit" disabled={submitting || !form.title.trim()}>
        Add
      </button>
    </form>
  );
}
