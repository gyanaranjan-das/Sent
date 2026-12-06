import { resendClient } from '../../integrations/resend.client.js';

export const createEmailDeliveryService = (client = resendClient) => ({
  async sendEmail({ to, subject, body }) {
    return client.sendPlainTextEmail({ to, subject, body });
  },
});

export const emailDeliveryService = createEmailDeliveryService();
