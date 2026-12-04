import { env } from '../config/env.js';

// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, _req, res, _next) => {
  const statusCode = err.statusCode ?? 500;

  if (statusCode >= 500) console.error(err);

  res.status(statusCode).json({
    success: false,
    error: {
      message: statusCode >= 500 && env.isProduction ? 'Internal server error' : err.message,
      ...(err.details && { details: err.details }),
      ...(!env.isProduction && statusCode >= 500 && { stack: err.stack }),
    },
  });
};
