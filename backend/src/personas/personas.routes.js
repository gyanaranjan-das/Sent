import { Router } from 'express';
import { aiRateLimiter } from '../middleware/rate-limit.middleware.js';
import { validateRequest } from '../middleware/validate.middleware.js';
import { personasController } from './personas.controller.js';
import { personaRequestSchema } from './schemas/persona-request.schema.js';
import { customPersonaSchema } from './schemas/persona.schema.js';

export const createPersonasRouter = (controller = personasController) => {
  const router = Router();

  router.get('/', controller.listOfficial);
  router.get('/:id', controller.getById);

  router.post(
    '/custom',
    aiRateLimiter,
    validateRequest(customPersonaSchema),
    controller.createCustom
  );
  router.put(
    '/custom/:id',
    aiRateLimiter,
    validateRequest(customPersonaSchema),
    controller.updateCustom
  );
  router.delete('/custom/:id', aiRateLimiter, controller.deleteCustom);

  router.post(
    '/requests',
    aiRateLimiter,
    validateRequest(personaRequestSchema),
    controller.submitRequest
  );

  return router;
};

export default createPersonasRouter();
