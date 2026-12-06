import { useCallback, useState } from 'react';
import { emailGenerationService } from '../services/emailGenerationService.js';
import { generateFormSchema } from '../utils/validation.js';

export function useEmailGeneration() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState(null);

  const generate = useCallback(
    async ({ description, tone, length, context, personaId, persona }) => {
      const parsed = generateFormSchema.safeParse({ description, tone, length, context });
      if (!parsed.success) {
        const message = parsed.error.issues[0]?.message || 'Invalid email description.';
        setError(message);
        throw new Error(message);
      }

      setIsGenerating(true);
      setError(null);
      try {
        const response = await emailGenerationService.generateEmail({
          ...parsed.data,
          personaId,
          persona,
        });
        return response.data;
      } catch (err) {
        const message = err?.message || 'Failed to generate email.';
        setError(message);
        throw err;
      } finally {
        setIsGenerating(false);
      }
    },
    []
  );

  return { isGenerating, error, generate };
}
