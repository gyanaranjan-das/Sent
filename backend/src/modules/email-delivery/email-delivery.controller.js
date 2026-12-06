import { sendSuccess } from '../../utils/api-response.js';
import { asyncHandler } from '../../utils/async-handler.js';
import { logger } from '../../utils/logger.js';
import { emailDeliveryService } from './email-delivery.service.js';

export const createEmailDeliveryController = (service = emailDeliveryService) => ({
  send: asyncHandler(async (req, res) => {
    const { to, subject, body } = req.validatedBody;
    logger.info('Submitting email via Resend');

    const result = await service.sendEmail({ to, subject, body });

    return sendSuccess(res, 200, result, 'Email accepted by delivery provider');
  }),
});

export const emailDeliveryController = createEmailDeliveryController();
