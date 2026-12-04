import { Router } from 'express';
import * as controller from '../controllers/todo.controller.js';
import { validate } from '../middleware/validate.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import {
  createTodoSchema,
  idParamSchema,
  listTodosSchema,
  updateTodoSchema,
} from '../validators/todo.validator.js';

const router = Router();

router
  .route('/')
  .get(validate(listTodosSchema), asyncHandler(controller.list))
  .post(validate(createTodoSchema), asyncHandler(controller.create));

router.delete('/completed', asyncHandler(controller.clearCompleted));

router
  .route('/:id')
  .get(validate(idParamSchema), asyncHandler(controller.getOne))
  .patch(validate(updateTodoSchema), asyncHandler(controller.update))
  .delete(validate(idParamSchema), asyncHandler(controller.remove));

export default router;
