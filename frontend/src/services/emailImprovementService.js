import { apiClient } from './apiClient.js';

export const emailImprovementService = {
  improveEmail({ subject, body, mode, tone, length, instructions, personaId, persona }) {
    return apiClient.post('/emails/improve', {
      subject,
      body,
      mode,
      tone,
      length,
      instructions,
      ...(personaId ? { personaId } : {}),
      ...(persona ? { persona } : {}),
    });
  },

  rewriteEmail({ subject, body, tone, length, personaId, persona }) {
    return apiClient.post('/emails/rewrite', {
      subject,
      body,
      tone,
      length,
      ...(personaId ? { personaId } : {}),
      ...(persona ? { persona } : {}),
    });
  },
};
