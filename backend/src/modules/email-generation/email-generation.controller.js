import { sendSuccess } from '../../utils/api-response.js';
import { asyncHandler } from '../../utils/async-handler.js';
import { logger } from '../../utils/logger.js';
import { emailGenerationService } from './email-generation.service.js';

export const createEmailGenerationController = (service = emailGenerationService) => ({
  generate: asyncHandler(async (req, res) => {
    const { description, tone, length, context, personaId, persona } = req.validatedBody;
    logger.info('Generating email', { tone, length, hasPersona: Boolean(personaId || persona) });

    const result = await service.generateEmail({
      description,
      tone,
      length,
      context,
      personaId,
      persona,
    });

    return sendSuccess(
      res,
      200,
      {
        subject: result.subject,
        body: result.body,
        tone: result.tone,
        length: result.length,
      },
      'Email generated successfully',
      result.meta
    );
  }),
});

export const emailGenerationController = createEmailGenerationController();
