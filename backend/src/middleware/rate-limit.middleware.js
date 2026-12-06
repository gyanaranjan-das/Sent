import rateLimit from 'express-rate-limit';
import { sendError } from '../utils/api-response.js';

const createLimiter = ({ windowMs, max, message }) =>
  rateLimit({
    windowMs,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (_req, res) => {
      return sendError(res, 429, 'RATE_LIMIT_EXCEEDED', message);
    },
  });

export const aiRateLimiter = createLimiter({
  windowMs: 60 * 1000,
  max: 25,
  message: 'Too many AI requests. Please wait a minute before trying again.',
});

export const sendRateLimiter = createLimiter({
  windowMs: 60 * 1000,
  max: 10,
  message: 'Too many email delivery requests. Please wait a minute before sending again.',
});
