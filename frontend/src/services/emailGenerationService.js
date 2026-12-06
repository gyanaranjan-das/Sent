import { apiClient } from './apiClient.js';

export const emailGenerationService = {
  generateEmail({ description, tone, length, context, personaId, persona }) {
    return apiClient.post('/emails/generate', {
      description,
      tone,
      length,
      context,
      ...(personaId ? { personaId } : {}),
      ...(persona ? { persona } : {}),
    });
  },
};
