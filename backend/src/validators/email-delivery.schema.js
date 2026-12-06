import { z } from 'zod';
import { sanitizeText } from '../utils/text-formatter.js';

export const emailDeliverySchema = z.object({
  to: z.preprocess(
    sanitizeText,
    z
      .string({ required_error: 'Recipient email is required' })
      .email('Invalid recipient email address')
      .max(320)
  ),
  subject: z.preprocess(
    sanitizeText,
    z
      .string({ required_error: 'Subject is required' })
      .min(1, 'Subject is required')
      .max(300, 'Subject must be at most 300 characters')
  ),
  body: z.preprocess(
    sanitizeText,
    z
      .string({ required_error: 'Email body is required' })
      .min(1, 'Email body is required')
      .max(15000, 'Email body must be at most 15000 characters')
  ),
});
