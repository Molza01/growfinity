import type { ErrorRequestHandler, RequestHandler } from 'express';
import { isProd } from '../config/env';

export const notFound: RequestHandler = (req, res) => {
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });
};

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  // Malformed JSON bodies etc. come through as 4xx errors with a status.
  const status = err.status ?? err.statusCode ?? 500;
  if (status >= 500) console.error(err);
  res.status(status).json({
    success: false,
    message: status >= 500 ? 'Something went wrong on our side. Please try again shortly.' : 'Invalid request.',
    ...(isProd || status < 500 ? {} : { stack: err.stack }),
  });
};
