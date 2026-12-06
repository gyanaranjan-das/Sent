import { z } from 'zod';

export const generateFormSchema = z.object({
  description: z
    .string()
    .trim()
    .min(5, 'Please enter at least 5 characters describing your email.')
    .max(2500, 'Description cannot exceed 2500 characters.'),
  tone: z.enum(['professional', 'formal', 'friendly', 'concise', 'persuasive']),
  length: z.enum(['short', 'medium', 'detailed']),
  context: z.string().max(1500, 'Context cannot exceed 1500 characters.').optional(),
});

export const improveFormSchema = z.object({
  subject: z.string().max(300, 'Subject cannot exceed 300 characters.').optional(),
  body: z
    .string()
    .trim()
    .min(5, 'Please provide at least 5 characters of draft content.')
    .max(10000, 'Draft body cannot exceed 10000 characters.'),
  mode: z.enum(['polish', 'grammar', 'shorten', 'expand']),
  tone: z.enum(['professional', 'formal', 'friendly', 'concise', 'persuasive']).optional(),
  length: z.enum(['short', 'medium', 'detailed']).optional(),
});

export const sendFormSchema = z.object({
  to: z.string().trim().email('Please enter a valid recipient email address.'),
  subject: z.string().trim().min(1, 'Subject is required.').max(300),
  body: z.string().trim().min(1, 'Email body is required.').max(15000),
});

export const formatFullEmail = (subject, body) => {
  const cleanSubject = (subject || '').trim();
  return cleanSubject ? `Subject: ${cleanSubject}\n\n${body || ''}` : body || '';
};
