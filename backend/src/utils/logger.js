import pino from 'pino';
import { env } from '../config/env.js';

const pinoLogger = pino({
  level: env.nodeEnv === 'test' ? 'silent' : env.nodeEnv === 'production' ? 'info' : 'debug',
  redact: {
    paths: ['req.headers.authorization', 'apiKey', 'groqApiKey', 'resendApiKey', 'body', 'subject'],
    censor: '[REDACTED]',
  },
  base: { service: 'sent-api' },
});

export const logger = {
  info(message, meta = {}) {
    pinoLogger.info(meta, message);
  },
  warn(message, meta = {}) {
    pinoLogger.warn(meta, message);
  },
  error(message, meta = {}) {
    pinoLogger.error(meta, message);
  },
};
