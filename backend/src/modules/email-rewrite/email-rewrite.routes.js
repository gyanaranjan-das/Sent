import { Router } from 'express';
import { aiRateLimiter } from '../../middleware/rate-limit.middleware.js';
import { validateRequest } from '../../middleware/validate.middleware.js';
import { emailRewriteController } from './email-rewrite.controller.js';
import { emailRewriteSchema } from './email-rewrite.validation.js';

export const createEmailRewriteRouter = (controller = emailRewriteController) => {
  const router = Router();
  router.post(
    '/rewrite',
    aiRateLimiter,
    validateRequest(emailRewriteSchema),
    controller.rewrite
  );
  return router;
};

export default createEmailRewriteRouter();
