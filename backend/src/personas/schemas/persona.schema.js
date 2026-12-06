import { z } from 'zod';
import { TONE_IDS } from '../../constants/emailOptions.js';
import { sanitizeText } from '../../utils/text-formatter.js';

export const WRITING_STYLE_IDS = [
  'professional',
  'formal',
  'conversational',
  'persuasive',
  'concise',
  'technical',
  'friendly',
  'structured',
  'executive',
  'academic',
];

const cleanList = (maxItems, maxItemLength) =>
  z
    .array(z.preprocess(sanitizeText, z.string().min(1).max(maxItemLength)))
    .max(maxItems)
    .optional()
    .default([]);

export const customPersonaSchema = z.object({
  id: z.preprocess(sanitizeText, z.string().max(100).optional()),
  name: z.preprocess(
    sanitizeText,
    z
      .string({ required_error: 'Persona name is required' })
      .min(2, 'Persona name must be at least 2 characters')
      .max(80, 'Persona name must be at most 80 characters')
  ),
  role: z.preprocess(
    sanitizeText,
    z
      .string({ required_error: 'Role is required' })
      .min(2, 'Role must be at least 2 characters')
      .max(100, 'Role must be at most 100 characters')
  ),
  description: z.preprocess(
    sanitizeText,
    z
      .string({ required_error: 'Description is required' })
      .min(5, 'Description must be at least 5 characters')
      .max(500, 'Description must be at most 500 characters')
  ),
  writingStyle: z.enum(WRITING_STYLE_IDS).default('professional'),
  defaultTone: z.enum(TONE_IDS).default('professional'),
  communicationBehavior: cleanList(8, 200),
  targetAudience: cleanList(8, 100),
  customInstructions: z.preprocess(
    sanitizeText,
    z.string().max(500, 'Custom instructions must be at most 500 characters').optional().default('')
  ),
});
