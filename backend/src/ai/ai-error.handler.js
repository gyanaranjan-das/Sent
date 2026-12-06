import { ApiError } from '../utils/api-error.js';

export const isTransientAiError = (error) => {
  const status = error?.status;
  return (
    status === 429 ||
    status === 500 ||
    status === 502 ||
    status === 503 ||
    status === 504 ||
    error?.code === 'ECONNRESET' ||
    error?.code === 'ETIMEDOUT'
  );
};

export const handleAiError = (error) => {
  if (error instanceof ApiError) {
    throw error;
  }
  if (error?.name === 'AbortError' || error?.code === 'ETIMEDOUT') {
    throw new ApiError(504, 'AI_TIMEOUT', 'The AI request timed out. Please try again.');
  }
  if (error?.status === 401 || error?.status === 403) {
    throw new ApiError(
      502,
      'AI_AUTH_ERROR',
      'AI provider authentication failed. Check server configuration.'
    );
  }
  if (error?.status === 429) {
    throw new ApiError(
      429,
      'AI_RATE_LIMITED',
      'AI provider rate limit reached. Please wait a moment and try again.'
    );
  }
  if (error?.status === 400 && /token|length|context/i.test(error?.message || '')) {
    throw new ApiError(
      400,
      'AI_TOKEN_LIMIT_EXCEEDED',
      'Input exceeds the AI model token limit. Please shorten your text.'
    );
  }
  throw new ApiError(
    502,
    'AI_PROVIDER_ERROR',
    'Failed to generate email content from the AI provider.'
  );
};
