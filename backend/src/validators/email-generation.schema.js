import { z } from 'zod';
import { LENGTH_IDS, TONE_IDS } from '../constants/emailOptions.js';
import { customPersonaSchema } from '../personas/schemas/persona.schema.js';
import { sanitizeText } from '../utils/text-formatter.js';

export const emailGenerationSchema = z
  .object({
    description: z.preprocess(sanitizeText, z.string().max(2500).optional().default('')),
    instructions: z.preprocess(sanitizeText, z.string().max(2500).optional().default('')),
    tone: z.enum(TONE_IDS).default('professional'),
    length: z.enum(LENGTH_IDS).default('medium'),
    context: z.preprocess(sanitizeText, z.string().max(1500).optional().default('')),
    personaId: z.preprocess(sanitizeText, z.string().max(100).optional()),
    persona: customPersonaSchema.optional(),
  })
  .superRefine((data, ctx) => {
    const text = data.description || data.instructions || '';
    if (text.length < 5) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['description'],
        message: 'Description must be at least 5 characters',
      });
    }
  })
  .transform((data) => ({
    description: data.description || data.instructions,
    tone: data.tone,
    length: data.length,
    context: data.context,
    personaId: data.personaId,
    persona: data.persona,
  }));
