import { Router } from 'express';
import { aiRateLimiter } from '../../middleware/rate-limit.middleware.js';
import { validateRequest } from '../../middleware/validate.middleware.js';
import { emailImprovementController } from './email-improvement.controller.js';
import { emailImprovementSchema } from './email-improvement.validation.js';

export const createEmailImprovementRouter = (controller = emailImprovementController) => {
  const router = Router();
  router.post(
    '/improve',
    aiRateLimiter,
    validateRequest(emailImprovementSchema),
    controller.improve
  );
  return router;
};

export default createEmailImprovementRouter();
