import { apiClient } from './apiClient.js';

export const emailImprovementService = {
  improveEmail({ subject, body, mode, tone, length }) {
    return apiClient.post('/emails/improve', {
      subject,
      body,
      mode,
      tone,
      length,
    });
  },

  rewriteEmail({ subject, body, tone, length }) {
    return apiClient.post('/emails/rewrite', {
      subject,
      body,
      tone,
      length,
    });
  },
};
