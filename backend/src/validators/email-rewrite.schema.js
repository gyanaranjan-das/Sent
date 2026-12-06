import { z } from 'zod';
import { LENGTH_IDS, TONE_IDS } from '../constants/emailOptions.js';
import { customPersonaSchema } from '../personas/schemas/persona.schema.js';
import { sanitizeText } from '../utils/text-formatter.js';

export const emailRewriteSchema = z.object({
  subject: z.preprocess(sanitizeText, z.string().max(300).optional().default('')),
  body: z.preprocess(
    sanitizeText,
    z
      .string({ required_error: 'Email body is required' })
      .min(5, 'Email body must be at least 5 characters')
      .max(10000, 'Email body must be at most 10000 characters')
  ),
  tone: z.enum(TONE_IDS).default('professional'),
  length: z.enum(LENGTH_IDS).default('medium'),
  personaId: z.preprocess(sanitizeText, z.string().max(100).optional()),
  persona: customPersonaSchema.optional(),
});
