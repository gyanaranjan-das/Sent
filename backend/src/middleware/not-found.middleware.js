import { sendError } from '../utils/api-response.js';

export const notFoundHandler = (req, res) => {
  return sendError(res, 404, 'NOT_FOUND', `Route ${req.method} ${req.originalUrl} not found.`);
};
