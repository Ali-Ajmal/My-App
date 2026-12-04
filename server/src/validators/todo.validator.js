import { z } from 'zod';
import mongoose from 'mongoose';
import { PRIORITIES } from '../models/todo.model.js';

const objectId = z
  .string()
  .refine((v) => mongoose.isValidObjectId(v), { message: 'Invalid id' });

const todoBody = z.object({
  title: z.string().trim().min(1, 'Title is required').max(200),
  description: z.string().trim().max(1000).optional(),
  completed: z.boolean().optional(),
  priority: z.enum(PRIORITIES).optional(),
  dueDate: z.coerce.date().nullable().optional(),
});

export const idParamSchema = z.object({ params: z.object({ id: objectId }) });

export const createTodoSchema = z.object({ body: todoBody });

export const updateTodoSchema = z.object({
  params: z.object({ id: objectId }),
  body: todoBody.partial().refine((b) => Object.keys(b).length > 0, {
    message: 'At least one field must be provided',
  }),
});

export const listTodosSchema = z.object({
  query: z.object({
    status: z.enum(['all', 'active', 'completed']).default('all'),
    search: z.string().trim().max(100).optional(),
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(20),
  }),
});
