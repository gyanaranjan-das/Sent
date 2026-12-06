import { env } from '../config/env.js';

let pinoLogger = null;

if (!process.env.VERCEL && env.nodeEnv !== 'test') {
  try {
    const { default: pino } = await import('pino');
    pinoLogger = pino({
      level: env.nodeEnv === 'production' ? 'info' : 'debug',
      redact: {
        paths: ['req.headers.authorization', 'apiKey', 'groqApiKey', 'resendApiKey', 'body', 'subject'],
        censor: '[REDACTED]',
      },
      base: { service: 'sent-api' },
    });
  } catch {
    pinoLogger = null;
  }
}

const emitFallback = (level, message, meta = {}) => {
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

export const logger = {
  info(message, meta = {}) {
    if (pinoLogger) pinoLogger.info(meta, message);
    else emitFallback('info', message, meta);
  },
  warn(message, meta = {}) {
    if (pinoLogger) pinoLogger.warn(meta, message);
    else emitFallback('warn', message, meta);
  },
  error(message, meta = {}) {
    if (pinoLogger) pinoLogger.error(meta, message);
    else emitFallback('error', message, meta);
  },
};
