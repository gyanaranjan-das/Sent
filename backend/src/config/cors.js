import { env } from './env.js';

export const corsOptions = {
  origin: env.clientUrl.split(',').map((origin) => origin.trim()),
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};
