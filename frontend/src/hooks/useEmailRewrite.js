import { useCallback, useState } from 'react';
import { emailImprovementService } from '../services/emailImprovementService.js';

export function useEmailRewrite() {
  const [isRewriting, setIsRewriting] = useState(false);
  const [error, setError] = useState(null);

  const rewrite = useCallback(async ({ subject, body, tone, length, personaId, persona }) => {
    if (!body?.trim() || body.trim().length < 5) {
      const message = 'Please provide at least 5 characters of email content to rewrite.';
      setError(message);
      throw new Error(message);
    }

    setIsRewriting(true);
    setError(null);
    try {
      const response = await emailImprovementService.rewriteEmail({
        subject,
        body,
        tone,
        length,
        personaId,
        persona,
      });
      return response.data;
    } catch (err) {
      const message = err?.message || 'Failed to rewrite email.';
      setError(message);
      throw err;
    } finally {
      setIsRewriting(false);
    }
  }, []);

  return { isRewriting, error, rewrite };
}
