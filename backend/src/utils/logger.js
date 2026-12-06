import pino from 'pino';
import { env } from '../config/env.js';

const createStructuredLogger = () => {
  if (process.env.VERCEL) {
    const emit = (level, message, meta = {}) => {
      if (env.nodeEnv === 'test') return;
      const entry = JSON.stringify({
        level,
        time: new Date().toISOString(),
        service: 'sent-api',
        msg: message,
        ...meta,
      });
      if (level === 'error') console.error(entry);
      else console.log(entry);
    };
    return {
      info: (message, meta) => emit('info', message, meta),
      warn: (message, meta) => emit('warn', message, meta),
      error: (message, meta) => emit('error', message, meta),
    };
  }

  const pinoLogger = pino({
    level: env.nodeEnv === 'test' ? 'silent' : env.nodeEnv === 'production' ? 'info' : 'debug',
    redact: {
      paths: ['req.headers.authorization', 'apiKey', 'groqApiKey', 'resendApiKey', 'body', 'subject'],
      censor: '[REDACTED]',
    },
    base: { service: 'sent-api' },
  });

  return {
    info: (message, meta = {}) => pinoLogger.info(meta, message),
    warn: (message, meta = {}) => pinoLogger.warn(meta, message),
    error: (message, meta = {}) => pinoLogger.error(meta, message),
  };
};

export const logger = createStructuredLogger();
