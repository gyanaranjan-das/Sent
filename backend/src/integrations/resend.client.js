import { Resend } from 'resend';
import { resendConfig } from '../config/resend.js';
import { ApiError } from '../utils/api-error.js';

let resendInstance = null;

export const getResendClient = () => {
  if (!resendConfig.isConfigured()) {
    throw new ApiError(
      503,
      'EMAIL_DELIVERY_NOT_CONFIGURED',
      'Email delivery is not configured on the server. Add RESEND_API_KEY and RESEND_FROM_EMAIL to backend/.env.'
    );
  }
  if (!resendInstance) {
    resendInstance = new Resend(resendConfig.apiKey);
  }
  return resendInstance;
};

const withTimeout = (promise, timeoutMs) =>
  Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(
        () => reject(new ApiError(504, 'EMAIL_DELIVERY_TIMEOUT', 'Email delivery timed out.')),
        timeoutMs
      )
    ),
  ]);

export const createResendClient = (clientProvider = getResendClient) => ({
  async sendPlainTextEmail({ to, subject, body }) {
    const resend = clientProvider();

    try {
      const response = await withTimeout(
        resend.emails.send({
          from: resendConfig.fromEmail,
          to: [to],
          subject,
          text: body,
        }),
        resendConfig.timeoutMs
      );

      if (response?.error) {
        throw new ApiError(
          502,
          'EMAIL_DELIVERY_FAILED',
          response.error.message || 'Failed to deliver email via Resend.'
        );
      }

      return {
        id: response?.data?.id || null,
        status: 'accepted',
      };
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError(
        502,
        'EMAIL_DELIVERY_FAILED',
        'Unable to send email through delivery provider.'
      );
    }
  },
});

export const resendClient = createResendClient();
