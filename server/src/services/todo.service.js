import { Todo } from '../models/todo.model.js';
import { ApiError } from '../utils/ApiError.js';

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export async function listTodos({ status, search, page, limit }) {
  const filter = {};
  if (status === 'active') filter.completed = false;
  if (status === 'completed') filter.completed = true;
  if (search) filter.title = { $regex: escapeRegex(search), $options: 'i' };

  const [items, total] = await Promise.all([
    Todo.find(filter)
      .sort({ completed: 1, createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),
    Todo.countDocuments(filter),
  ]);

  return { items, meta: { page, limit, total, pages: Math.ceil(total / limit) || 1 } };
}

export async function getTodo(id) {
  const todo = await Todo.findById(id);
  if (!todo) throw ApiError.notFound('Todo not found');
  return todo;
}

export function createTodo(data) {
  return Todo.create(data);
}

export async function updateTodo(id, data) {
  const todo = await Todo.findByIdAndUpdate(id, data, { returnDocument: 'after', runValidators: true });
  if (!todo) throw ApiError.notFound('Todo not found');
  return todo;
}

export async function deleteTodo(id) {
  const todo = await Todo.findByIdAndDelete(id);
  if (!todo) throw ApiError.notFound('Todo not found');
}

export async function clearCompleted() {
  const { deletedCount } = await Todo.deleteMany({ completed: true });
  return deletedCount;
}
