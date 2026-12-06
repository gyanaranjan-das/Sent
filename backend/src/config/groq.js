import { env, isPlaceholder } from './env.js';

export const groqConfig = {
  apiKey: env.groqApiKey,
  model: env.groqModel,
  timeoutMs: env.aiTimeoutMs,
  maxTokens: 1200,
  isConfigured: () => !isPlaceholder(env.groqApiKey),
};
