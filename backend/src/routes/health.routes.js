import { Router } from 'express';
import { groqConfig } from '../config/groq.js';
import { resendConfig } from '../config/resend.js';
import { sendSuccess } from '../utils/api-response.js';

const router = Router();

router.get('/health', (_req, res) => {
  return sendSuccess(
    res,
    200,
    {
      status: 'ok',
      service: 'sent-api',
      version: 'v1',
      capabilities: {
        aiConfigured: groqConfig.isConfigured(),
        emailDeliveryConfigured: resendConfig.isConfigured(),
      },
      timestamp: new Date().toISOString(),
    },
    'Server is healthy'
  );
});

export default router;
