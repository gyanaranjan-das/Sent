import { ApiError } from '../utils/api-error.js';

export const validateRequest = (schema) => (req, _res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    const details = result.error.issues.map((issue) => ({
      field: issue.path.join('.') || 'body',
      message: issue.message,
    }));
    return next(
      new ApiError(
        400,
        'VALIDATION_ERROR',
        details[0]?.message || 'Invalid request payload',
        details
      )
    );
  }
  req.validatedBody = result.data;
  return next();
};
