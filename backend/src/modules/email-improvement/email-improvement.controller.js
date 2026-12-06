import { sendSuccess } from '../../utils/api-response.js';
import { asyncHandler } from '../../utils/async-handler.js';
import { logger } from '../../utils/logger.js';
import { emailImprovementService } from './email-improvement.service.js';

export const createEmailImprovementController = (service = emailImprovementService) => ({
  improve: asyncHandler(async (req, res) => {
    const { subject, body, mode, tone, length, instructions } = req.validatedBody;
    logger.info('Improving email', { mode, tone });

    const result = await service.improveEmail({
      subject,
      body,
      mode,
      tone,
      length,
      instructions,
    });

    return sendSuccess(
      res,
      200,
      {
        subject: result.subject,
        body: result.body,
        tone: result.tone,
        mode: result.mode,
      },
      'Email improved successfully',
      result.meta
    );
  }),
});

export const emailImprovementController = createEmailImprovementController();
