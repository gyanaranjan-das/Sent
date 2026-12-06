import { Router } from 'express';
import { sendRateLimiter } from '../../middleware/rate-limit.middleware.js';
import { validateRequest } from '../../middleware/validate.middleware.js';
import { emailDeliveryController } from './email-delivery.controller.js';
import { emailDeliverySchema } from './email-delivery.validation.js';

export const createEmailDeliveryRouter = (controller = emailDeliveryController) => {
  const router = Router();
  router.post(
    '/send',
    sendRateLimiter,
    validateRequest(emailDeliverySchema),
    controller.send
  );
  return router;
};

export default createEmailDeliveryRouter();
