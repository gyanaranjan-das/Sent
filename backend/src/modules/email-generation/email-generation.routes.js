import { Router } from 'express';
import { aiRateLimiter } from '../../middleware/rate-limit.middleware.js';
import { validateRequest } from '../../middleware/validate.middleware.js';
import { emailGenerationController } from './email-generation.controller.js';
import { emailGenerationSchema } from './email-generation.validation.js';

export const createEmailGenerationRouter = (controller = emailGenerationController) => {
  const router = Router();
  router.post(
    '/generate',
    aiRateLimiter,
    validateRequest(emailGenerationSchema),
    controller.generate
  );
  return router;
};

export default createEmailGenerationRouter();
