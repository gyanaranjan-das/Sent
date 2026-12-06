import { apiClient } from './apiClient.js';

export const emailGenerationService = {
  generateEmail({ description, tone, length, context }) {
    return apiClient.post('/emails/generate', {
      description,
      tone,
      length,
      context,
    });
  },
};
