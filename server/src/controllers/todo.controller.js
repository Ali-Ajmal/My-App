import * as todoService from '../services/todo.service.js';

export const list = async (req, res) => {
  const { items, meta } = await todoService.listTodos(req.validated.query);
  res.json({ success: true, data: items, meta });
};

export const getOne = async (req, res) => {
  const todo = await todoService.getTodo(req.validated.params.id);
  res.json({ success: true, data: todo });
};

export const create = async (req, res) => {
  const todo = await todoService.createTodo(req.validated.body);
  res.status(201).json({ success: true, data: todo });
};

export const update = async (req, res) => {
  const todo = await todoService.updateTodo(req.validated.params.id, req.validated.body);
  res.json({ success: true, data: todo });
};

export const remove = async (req, res) => {
  await todoService.deleteTodo(req.validated.params.id);
  res.status(204).end();
};

export const clearCompleted = async (_req, res) => {
  const deleted = await todoService.clearCompleted();
  res.json({ success: true, data: { deleted } });
};
