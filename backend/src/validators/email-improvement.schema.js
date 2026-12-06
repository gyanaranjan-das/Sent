import { z } from 'zod';
import { IMPROVEMENT_MODE_IDS, LENGTH_IDS, TONE_IDS } from '../constants/emailOptions.js';
import { customPersonaSchema } from '../personas/schemas/persona.schema.js';
import { sanitizeText } from '../utils/text-formatter.js';

export const emailImprovementSchema = z.object({
  subject: z.preprocess(sanitizeText, z.string().max(300).optional().default('')),
  body: z.preprocess(
    sanitizeText,
    z
      .string({ required_error: 'Email body is required' })
      .min(5, 'Email body must be at least 5 characters')
      .max(10000, 'Email body must be at most 10000 characters')
  ),
  tone: z.enum(TONE_IDS).default('professional'),
  mode: z.enum(IMPROVEMENT_MODE_IDS).default('polish'),
  length: z.enum(LENGTH_IDS).optional(),
  instructions: z.preprocess(sanitizeText, z.string().max(1000).optional().default('')),
  personaId: z.preprocess(sanitizeText, z.string().max(100).optional()),
  persona: customPersonaSchema.optional(),
});
