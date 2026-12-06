import { Router } from 'express';
import emailDeliveryRoutes from '../modules/email-delivery/email-delivery.routes.js';
import emailGenerationRoutes from '../modules/email-generation/email-generation.routes.js';
import emailImprovementRoutes from '../modules/email-improvement/email-improvement.routes.js';
import emailRewriteRoutes from '../modules/email-rewrite/email-rewrite.routes.js';
import personasRoutes from '../personas/personas.routes.js';
import healthRoutes from './health.routes.js';

export const createApiV1Router = ({
  generationRouter = emailGenerationRoutes,
  improvementRouter = emailImprovementRoutes,
  rewriteRouter = emailRewriteRoutes,
  deliveryRouter = emailDeliveryRoutes,
  personasRouter = personasRoutes,
} = {}) => {
  const router = Router();

  router.use(healthRoutes);
  router.use('/emails', generationRouter);
  router.use('/emails', improvementRouter);
  router.use('/emails', rewriteRouter);
  router.use('/emails', deliveryRouter);
  router.use('/personas', personasRouter);

  return router;
};

export default createApiV1Router();
