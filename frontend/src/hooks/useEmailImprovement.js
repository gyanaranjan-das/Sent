import { useCallback, useState } from 'react';
import { emailImprovementService } from '../services/emailImprovementService.js';
import { improveFormSchema } from '../utils/validation.js';

export function useEmailImprovement() {
  const [isImproving, setIsImproving] = useState(false);
  const [error, setError] = useState(null);

  const improve = useCallback(async ({ subject, body, mode, tone, length }) => {
    const parsed = improveFormSchema.safeParse({ subject, body, mode, tone, length });
    if (!parsed.success) {
      const message = parsed.error.issues[0]?.message || 'Invalid draft input.';
      setError(message);
      throw new Error(message);
    }

    setIsImproving(true);
    setError(null);
    try {
      const response = await emailImprovementService.improveEmail(parsed.data);
      return response.data;
    } catch (err) {
      const message = err?.message || 'Failed to improve email.';
      setError(message);
      throw err;
    } finally {
      setIsImproving(false);
    }
  }, []);

  const rewrite = useCallback(async ({ subject, body, tone, length }) => {
    if (!body?.trim()) {
      const message = 'Please provide email content to rewrite.';
      setError(message);
      throw new Error(message);
    }

    setIsImproving(true);
    setError(null);
    try {
      const response = await emailImprovementService.rewriteEmail({
        subject,
        body,
        tone,
        length,
      });
      return response.data;
    } catch (err) {
      const message = err?.message || 'Failed to rewrite email.';
      setError(message);
      throw err;
    } finally {
      setIsImproving(false);
    }
  }, []);

  return { isImproving, error, improve, rewrite };
}
