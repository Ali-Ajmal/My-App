import { request } from './client.js';

export const todosApi = {
  list: (params) => request('/todos', { params }),
  create: (data) => request('/todos', { method: 'POST', body: data }).then((r) => r.data),
  update: (id, data) => request(`/todos/${id}`, { method: 'PATCH', body: data }).then((r) => r.data),
  remove: (id) => request(`/todos/${id}`, { method: 'DELETE' }),
  clearCompleted: () => request('/todos/completed', { method: 'DELETE' }),
};
