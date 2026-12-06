import { sendSuccess } from '../../utils/api-response.js';
import { asyncHandler } from '../../utils/async-handler.js';
import { logger } from '../../utils/logger.js';
import { emailRewriteService } from './email-rewrite.service.js';

export const createEmailRewriteController = (service = emailRewriteService) => ({
  rewrite: asyncHandler(async (req, res) => {
    const { subject, body, tone, length } = req.validatedBody;
    logger.info('Rewriting email', { tone, length });

    const result = await service.rewriteEmail({ subject, body, tone, length });

    return sendSuccess(
      res,
      200,
      {
        subject: result.subject,
        body: result.body,
        tone: result.tone,
        length: result.length,
      },
      'Email rewritten successfully',
      result.meta
    );
  }),
});

export const emailRewriteController = createEmailRewriteController();
