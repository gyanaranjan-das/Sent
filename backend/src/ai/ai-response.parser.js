import { z } from 'zod';
import { ApiError } from '../utils/api-error.js';
import { normalizeEmailOutput } from '../utils/email-formatter.js';

const aiEmailSchema = z.object({
  subject: z.string().trim().min(1, 'Subject cannot be empty').max(300),
  body: z.string().trim().min(1, 'Body cannot be empty').max(15000),
});

export const parseAiEmailResponse = (rawContent) => {
  if (typeof rawContent !== 'string' || !rawContent.trim()) {
    throw new ApiError(502, 'AI_INVALID_RESPONSE', 'AI returned an empty response.');
  }

  let cleaned = rawContent.trim();
  if (cleaned.startsWith('```')) {
    cleaned = cleaned
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/, '')
      .trim();
  }

  let parsed;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    throw new ApiError(502, 'AI_MALFORMED_JSON', 'AI returned malformed JSON output.');
  }

  const result = aiEmailSchema.safeParse(parsed);
  if (!result.success) {
    throw new ApiError(
      502,
      'AI_SCHEMA_MISMATCH',
      'AI response did not match the expected email format.'
    );
  }

  return normalizeEmailOutput(result.data);
};
