import { apiClient } from './apiClient.js';

export const emailDeliveryService = {
  sendEmail({ to, subject, body }) {
    return apiClient.post('/emails/send', {
      to,
      subject,
      body,
    });
  },
};
