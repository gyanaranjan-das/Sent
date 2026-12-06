import { env, isPlaceholder } from './env.js';

export const resendConfig = {
  apiKey: env.resendApiKey,
  fromEmail: env.resendFromEmail,
  timeoutMs: env.emailTimeoutMs,
  isConfigured: () => !isPlaceholder(env.resendApiKey) && !isPlaceholder(env.resendFromEmail),
};
