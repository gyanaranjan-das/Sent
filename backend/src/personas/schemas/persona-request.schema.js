import { z } from 'zod';
import { sanitizeText } from '../../utils/text-formatter.js';

export const personaRequestSchema = z.object({
  personaName: z.preprocess(
    sanitizeText,
    z
      .string({ required_error: 'Persona name is required' })
      .min(2, 'Persona name must be at least 2 characters')
      .max(80, 'Persona name must be at most 80 characters')
  ),
  description: z.preprocess(
    sanitizeText,
    z
      .string({ required_error: 'Description is required' })
      .min(10, 'Description must be at least 10 characters')
      .max(1000, 'Description must be at most 1000 characters')
  ),
  reason: z.preprocess(
    sanitizeText,
    z.string().max(500, 'Reason must be at most 500 characters').optional().default('')
  ),
  additionalDetails: z.preprocess(
    sanitizeText,
    z.string().max(500, 'Additional details must be at most 500 characters').optional().default('')
  ),
});
