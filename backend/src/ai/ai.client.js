import Groq from 'groq-sdk';
import { groqConfig } from '../config/groq.js';
import { ApiError } from '../utils/api-error.js';

let groqClient = null;

export const getGroqClient = () => {
  if (!groqConfig.isConfigured()) {
    throw new ApiError(
      503,
      'AI_NOT_CONFIGURED',
      'Groq API key is not configured on the server. Add GROQ_API_KEY to backend/.env.'
    );
  }
  if (!groqClient) {
    groqClient = new Groq({
      apiKey: groqConfig.apiKey,
      timeout: groqConfig.timeoutMs,
    });
  }
  return groqClient;
};
