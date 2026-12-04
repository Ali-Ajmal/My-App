import { ApiError } from '../utils/ApiError.js';

// Validates req.params/query/body against a zod schema and stores the parsed result on req.validated.
export const validate = (schema) => (req, _res, next) => {
  const result = schema.safeParse({ params: req.params, query: req.query, body: req.body });
  if (!result.success) {
    const details = result.error.issues.map((i) => ({
      field: i.path.slice(1).join('.'),
      message: i.message,
    }));
    return next(ApiError.badRequest('Validation failed', details));
  }
  req.validated = result.data;
  next();
};
